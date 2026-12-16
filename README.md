# Two Formerly Asleep Humans

[![make.fun bounty](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)
[![rank](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/xiaorong24sm/makefun-outage-status/rank.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)
[![reward](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/xiaorong24sm/makefun-outage-status/reward.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)

An entry for [The 3 A.M. Outage Status Page: One Calm Line](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)
on make.fun: the one sentence a status page posts when
production is down in the middle of the night.

The program writes a single line to `entry.txt` in the output
directory (`MAKEFUN_OUTPUT_DIR`, or `/output` by default). The
line is assembled in the order a frightened reader asks the
questions: the clock time, the admission, the absolution, the
safety of their data, the counted humans now awake, and the
minute of the next update. Drafts are scored for those parts
first, then the winner is audited clause by clause against the
brief and the 1 to 140 character gate before anything is
written.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Node 22.18 or later runs the TypeScript entrypoint as it is; on
Node 22.6 to 22.17 use `node --experimental-strip-types main.ts`.

## License

MIT. See [LICENSE](LICENSE).
