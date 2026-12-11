#!/usr/bin/env bash
# Renders blog cover / share images from scripts/cover.html into
# public/images/covers/. Needs the agent-browser CLI (npm i -g agent-browser).
# Usage: bash scripts/covers.sh
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/images/covers
template="file:///$(pwd -W 2>/dev/null || pwd)/scripts/cover.html"

enc() { node -e "process.stdout.write(encodeURIComponent(process.argv[1]))" "$1"; }

render() { # slug, title, top line, badge name, theme
  agent-browser open "$template?title=$(enc "$2")&top=$(enc "$3")&name=$(enc "$4")&theme=$(enc "${5:-classic}")" >/dev/null
  agent-browser wait 900 >/dev/null
  agent-browser screenshot "public/images/covers/$1.png" >/dev/null
  echo "public/images/covers/$1.png"
}

agent-browser open "about:blank" >/dev/null
agent-browser set viewport 1200 630 >/dev/null

render why-is-d-called-david-cyberpunk-edgerunners-2 "Is D David Martinez? Why D is called David" "HELLO" "D." cyber
render is-david-martinez-a-netrunner-cyberpunk-edgerunners "Is David Martinez a netrunner?" "HELLO" "David" cyber
render gifts-for-daves               "Gifts for Dave: 35 ideas for anyone called Dave or David" "HO HO HO" "Dave"        gifts
render what-does-the-name-dave-mean  "What does the name Dave mean?"                       "HELLO"    "Beloved"     meaning
render how-popular-is-the-name-david "How many Davids are there in the world?"             "HELLO"    "13 million"  numbers
render famous-daves                  "Famous Daves: the most notable people called Dave"   "HELLO"    "Famous"      famous
render david-in-other-languages      "David in Welsh is Dafydd: David in other languages"  "HELLO"    "Dafydd"      languages
render st-davids-day                 "St David's Day 2027: Monday 1 March"                 "HELLO"    "Dewi"        wales
render st-davids-day-gifts           "St David's Day gifts: 18 ideas for 1 March"          "HELLO"    "Dave"        wales
render nicknames-for-david           "Nicknames for David: Dave, Davy, Dai and the rest"   "HELLO"    "Davo"        nicknames
render happy-birthday-dave          "Happy birthday, Dave: 40 birthday messages"         "PARTY!"   "Dave"        gift
render dave-jokes                   "Dave jokes: 30 jokes and puns about the name Dave"  "HELLO"    "Ha ha"       classic
render gift                          "Give a Dave a year of being a Dave"                   "HO HO HO" "Dave"        gift

agent-browser close >/dev/null || true
