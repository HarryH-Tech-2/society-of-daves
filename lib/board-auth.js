// Sign-in for the members' board. There are no passwords: a member types
// their email, gets a link, and the link sets a session cookie.
//
// Both the link and the cookie are small signed tokens (HMAC with
// BOARD_SECRET), so no sign-in state needs storing. A token is
// base64url(JSON payload) + "." + signature.

import { stripeRequest } from './stripe.js';
import { hasActiveGift } from './gift.js';

export const COOKIE = 'dave_board';
export const LOGIN_TTL_MS = 30 * 60 * 1000; // sign-in links last 30 minutes
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // stay signed in for 30 days
export const RECHECK_MS = 24 * 60 * 60 * 1000; // re-check membership once a day

const enc = new TextEncoder();
const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function hmac(secret, message) {
  if (!secret || secret.length < 16) throw new Error('BOARD_SECRET must be set (at least 16 characters)');
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(message))));
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// purpose is 'login' or 'session', so a sign-in link can't be used as a cookie.
export async function signToken(secret, { email, purpose, ttlMs, now = Date.now() }) {
  const body = b64url(enc.encode(JSON.stringify({ e: email, p: purpose, x: now + ttlMs })));
  return `${body}.${await hmac(secret, body)}`;
}

// Returns the email, or null if the token is forged, expired or for something else.
export async function verifyToken(secret, token, purpose, now = Date.now()) {
  if (typeof token !== 'string' || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  try {
    if (!safeEqual(sig, await hmac(secret, body))) return null;
    const data = JSON.parse(new TextDecoder().decode(fromB64url(body)));
    if (data.p !== purpose || typeof data.e !== 'string' || !(data.x > now)) return null;
    return data.e;
  } catch {
    return null;
  }
}

export function readCookie(request, name = COOKIE) {
  const header = request.headers.get('cookie') || '';
  const match = header.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function sessionCookie(token, maxAgeMs = SESSION_TTL_MS) {
  return `${COOKIE}=${encodeURIComponent(token)}; Path=/; Max-Age=${Math.floor(maxAgeMs / 1000)}; HttpOnly; Secure; SameSite=Lax`;
}
export const clearCookie = () => `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;

export const normaliseEmail = (email) => String(email || '').trim().toLowerCase();
export const isEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 200;

export function adminEmails(env) {
  return String(env.BOARD_ADMIN_EMAILS || '').split(',').map(normaliseEmail).filter(Boolean);
}
export const isAdmin = (env, email) => adminEmails(env).includes(normaliseEmail(email));

// A paying member (active Stripe subscription) or someone whose gift
// membership has started and not yet ended.
export async function isPayingMember(env, email) {
  const query = encodeURIComponent(`email:"${email.replace(/"/g, '')}"`);
  const customers = await stripeRequest(env.STRIPE_SECRET_KEY, 'GET', `/customers/search?query=${query}`);
  for (const customer of customers.data.slice(0, 5)) {
    for (const status of ['active', 'past_due']) {
      const subs = await stripeRequest(env.STRIPE_SECRET_KEY, 'GET', `/subscriptions?customer=${customer.id}&status=${status}&limit=1`);
      if (subs.data.length) return true;
    }
  }
  return false;
}

export async function isMember(env, email) {
  if (isAdmin(env, email)) return true;
  if (await isPayingMember(env, email)) return true;
  return hasActiveGift(env, email);
}
