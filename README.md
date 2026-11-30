[![make.fun](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/donatfarm01/cat-picture-showdown/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/donatfarm01/cat-picture-showdown/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)

# Cutest Cat Picture Showdown

Entry for the [Cutest Cat Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429) bounty on make.fun.

A tiny ginger kitten with huge round amber eyes, caught mid-yawn, wedged snugly into a small cardboard box that is slightly too small for it, one tiny paw draped over the box edge. Soft warm light, plain cream background — cuteness at a glance, a small story in the frame, and a clean, instantly readable composition.

## How it works

`main.ts` writes the AI-generated picture (`assets/cat.jpg`) to `/output/entry.png`. The sandbox has no network, so the program is fully deterministic: it ships the finished picture in the repo and writes those exact bytes on every run, after checking the file's sha256 against the expected hash and verifying the written file back (byte-identical, whole JPEG, inside the gate limits).

## The gate

`/output/entry.png` must be a whole PNG or JPEG, at most 1 MiB and at most 1024×1024 pixels. The entry picture is a 1024×1024 JPEG of 183,042 bytes — comfortably inside the gate.

## Run it

```sh
node main.ts
# writes /output/entry.png
```

## License

MIT — see [LICENSE](LICENSE).
