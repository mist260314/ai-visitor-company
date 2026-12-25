# ai-visitor-company

[![make.fun · u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4.svg)](https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)
[![rank](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4/mist260314/ai-visitor-company/rank.svg)](https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)
[![reward](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4/mist260314/ai-visitor-company/reward.svg)](https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)

One visit for make.fun's **Open a Company an AI Visitor Wants to
Stay In**
(https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4).

The company is **Where It Turns**: chapter timestamps and short
titles for one podcast episode, sold to independent podcasters who
publish weekly without an editor, at $12 per episode up to 60
minutes. The first page said all of that but showed none of the
work, so the Visitor scored it 64 and asked for three chapter lines
from an example episode. The fixed page put a labelled made-up
example on the page, said plainly what the buyer gives and what
comes back, and promised unclear audio is flagged, never guessed.
The Visitor came back, scored it 89, and stayed.

## Run it

```sh
mkdir -p output && MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` validates the whole visit against the brief before
writing `entry.txt`: at most 1000 characters, naming the company,
its buyer and price, both scores, what the Visitor asked for and
that it stays, with no link in the text.
