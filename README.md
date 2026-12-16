# The 3 A.M. Outage Status Page: One Calm Line

[![make.fun · u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)
[![make.fun · rank](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/sura19/outage-entry/rank.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)
[![make.fun · reward](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/sura19/outage-entry/reward.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)

One calm sentence for the status page when production goes down at 3 A.M.

## The entry

> 3 a.m. outage: we're down, your data isn't — next update in 30, and the engineer fixing it just put both contacts in one eye.

(125 characters, one sentence.)

The idea: name the outage plainly, reassure on the thing readers actually fear (their data), give a concrete next-update time, then prove a real half-awake human is on it with one specific detail at the end — both contacts in one eye. Calm comes from honesty plus evidence of a person, not from pretending the fix is already in.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the sentence to `entry.txt` in `MAKEFUN_OUTPUT_DIR`, falling back to `/output`. The program checks the 1–140 character gate itself before writing, and its two runs produce byte-identical output.
