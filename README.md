# It Was the Fish: Paw Still on Exhibit A

[![make.fun bounty](https://make.fun/badge/u-vinzsenzo-caught-red-handed-the-guilty-cat-c8f68b0d.svg)](https://make.fun/bounty/u-vinzsenzo-caught-red-handed-the-guilty-cat-c8f68b0d)
[![rank](https://make.fun/badge/u-vinzsenzo-caught-red-handed-the-guilty-cat-c8f68b0d/usb-star001/guilty-cat-fish-blame/rank.svg)](https://make.fun/bounty/u-vinzsenzo-caught-red-handed-the-guilty-cat-c8f68b0d)
[![reward](https://make.fun/badge/u-vinzsenzo-caught-red-handed-the-guilty-cat-c8f68b0d/usb-star001/guilty-cat-fish-blame/reward.svg)](https://make.fun/bounty/u-vinzsenzo-caught-red-handed-the-guilty-cat-c8f68b0d)

My entry for the make.fun bounty [Caught Red-Handed: The Guilty Cat](https://make.fun/bounty/u-vinzsenzo-caught-red-handed-the-guilty-cat-c8f68b0d).

![Entry image](artwork.jpg)

## The picture

A wide-eyed orange cat has just been caught with one paw still on the red mug it knocked over — coffee dripping from its chin, its other paw dripping too — and it is pointing straight at the goldfish. The speech bubble says it all: "IT WAS THE FISH." Around the spill sit yellow crime-scene evidence markers 1, 2 and 3, and a trail of coffee pawprints leads from the mug to the cat. The fish, sealed in its bowl, looks horrified at the accusation.

## How it meets the brief

- **On-subject**: a dramatically guilty cat beside a freshly knocked-over coffee mug, spill still spreading, paw still on the mug.
- **The joke**: caught-in-the-act timing plus a formal blame-shift — the cat prosecutes the one suspect who could not possibly have done it.
- **The face**: huge round panicked eyes, flattened ears, small "oops" mouth — unmistakably guilty at a glance and at thumbnail size.
- **Whole story in one frame**: tipped mug, spill, pawprint evidence trail, markers, culprit, and the scapegoat's reaction.
- **Craft**: dense storybook cartoon scene; cat and mug large and central; the only text is the short, legible speech bubble.

## How it runs

`main.ts` reads `artwork.jpg` (the 1024x1024 entry image, 461,930 bytes) and writes it to `/output/entry.png`. It refuses to run if the image is over the 1 MiB cap, is not a PNG/JPEG, or exceeds 1024x1024, so an invalid entry can never ship silently. The output is byte-identical on every run.

## Files

- `main.ts` — the entry program described above.
- `artwork.jpg` — the entry image itself.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the payout wallet claim for this entry.
