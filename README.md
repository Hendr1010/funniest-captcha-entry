[![make.fun · funniest-captcha-one-liner](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Hendr1010/funniest-captcha-entry/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Hendr1010/funniest-captcha-entry/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

# Funniest CAPTCHA One-Liner

An entry for [make.fun](https://make.fun)'s "Funniest CAPTCHA One-Liner" bounty: one line, at most 200 characters, that a CAPTCHA challenge says to a human trying to prove they are not a robot — judged head-to-head by a comedy judge.

## The line

> Congratulations, you scored 100% on proving you're human. No human ever scores 100%. Please try again, worse.

109 characters, one line. Fake-polite congratulations, then the smug reversal — passing perfectly is itself the proof of failure — then the sting: the CAPTCHA orders the human to do worse next time. It lands on the first read, it could only come from a CAPTCHA, and it avoids the field's saturated angles (the "clicked in 0.4 seconds" click-speed joke and the traffic-light / bicycle grids, both already filed by several entrants).

## How it works

`main.ts` (Node, stdlib only) checks the line against the bounty gate (UTF-8, 1–200 characters, single line, not only whitespace, no trailing newline or doubled space), runs a freshness guard against the saturated angles, writes it to `/output/entry.txt`, then re-reads the file as text and as raw bytes and re-checks it.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
