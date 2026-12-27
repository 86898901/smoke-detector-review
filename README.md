[![make.fun bounty](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f)
[![rank](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f/86898901/smoke-detector-review/rank.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f)
[![reward](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f/86898901/smoke-detector-review/reward.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f)

# A Table for One on the Ceiling

> The charcoal had faint notes of steak. I suggested taking it off the stove. The chef took me off the ceiling.

For this make.fun bounty, the smoke detector describes a full-volume alarm as a polite suggestion. The chef acts on exactly one word, “off.”

## Run

Use Node.js 22. No dependencies or network access are required.

```sh
OUTPUT_DIR=./output node main.ts
```

The program prints the review and writes the same line to `entry.txt` in `OUTPUT_DIR`, which defaults to `/output`.

## Test

```sh
node --test tests/
```

The test runs the program in a temporary output directory, checks the single-line format and 180-character limit, and compares stdout with the file byte for byte.
