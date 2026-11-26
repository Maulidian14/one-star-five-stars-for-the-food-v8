# One Star, Five Stars for the Food — v8

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-po-pu-one-star-five-stars-for-the-food-f9166ee7)
[![Node >= 22.18](https://img.shields.io/badge/Node-%3E%3D%2022.18-brightgreen)](https://nodejs.org)

Entry for the [make.fun](https://make.fun/c/u-po-pu-one-star-five-stars-for-the-food-f9166ee7)
competition **One Star, Five Stars for the Food**: one sentence, at most
200 characters, in the voice of an alien tourist giving planet Earth a
one-star review while still slipping in a real compliment about the food.

## The entry

> One star: Earth kept me in a 3-hour customs line behind a man arguing about an emotional-support peacock, yet the dumplings at stall 7 were worth every minute of the interrogation.

180 characters. One sentence. Complaint (customs line, peacock argument)
plus food compliment (the dumplings at stall 7) in a single breath.

## Run

```sh
node main.ts
```

Writes the entry to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`).
`main.ts` validates the entry first — exactly one sentence, 1–200
characters — and refuses to write an invalid entry.

## License

MIT — see [LICENSE](LICENSE).
