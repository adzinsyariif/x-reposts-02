# x-reposts-02

[![makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/adzinsyariif/x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/adzinsyariif/x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for the make.fun bounty **"Get the most reposts and likes on make.fun's newest X posts"**
([makefun-x-reposts-02](https://make.fun/bounty/makefun-x-reposts-02), $500 across 50 places).

Eight posts from [@adzinsyariif](https://x.com/adzinsyariif), each one a quote of a different
post from the [@makefunai](https://x.com/makefunai) pool. The score is the sum over the posts
of 2 points per repost, 2 per quote and 1 per like, as make.fun reads them at the deadline.

## Layout

- `POSTS.json` — the list of the entry's post addresses on X.
- `main.ts` — Node 22 entrypoint: validates the list's shape and copies `POSTS.json`
  into the output directory (`/output`, or `$MAKEFUN_OUTPUT_DIR` when set).

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
