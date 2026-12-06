# Results of benchmark

I've spent some time to increase the performance of this module, and I've used nano-bench 1.3.0 for benchmark and compare code.
In this file you will find the results of the improvements.

Measured with Node.js v26.13.1 on Windows 11 with an Intel Core i9-9900 CPU @ 3.10GHz.

> [!NOTE]
> Absolute times depend heavily on the CPU and the current system load, so they vary between machines.
> The previous results were measured on an AMD Ryzen 9 5900HX CPU, while the current results come from an older Intel Core i9-9900.
>
> | CPU                | released | Cinebench R23 single-core |
> | ------------------ | -------- | ------------------------- |
> | AMD Ryzen 9 5900HX | 2021     | ~1,500                    |
> | Intel Core i9-9900 | 2019     | ~1,280                    |
>
> The relative differences between the implementations stay the same, so compare the percentages rather than the absolute times.

Rough op/s difference between the CPUs (calculated from the median times):

| name            | AMD Ryzen 9 5900HX | Intel Core i9-9900 | difference |
| --------------- | ------------------ | ------------------ | ---------- |
| decode_small_v1 | 715k               | 652k               | ~9% fewer  |
| decode_small_v2 | 850k               | 793k               | ~7% fewer  |
| decode_small_v3 | 1057k              | 947k               | ~10% fewer |
| var_int_pop     | 368k               | 378k               | ~3% more   |
| var_int_decode  | 662k               | 674k               | ~2% more   |

The decoders run about 7–10% slower on the Intel CPU, while the var int benchmark is about the same on both.
There are no comparable Ryzen 9 results for the large deck code.

## Test execution

```
yarn nano-benchmark
```

Runs every file in `benchmark/` in its own process.

## With large deck code

Confidence interval: 95% bootstrap-percentile of the median (1,000 resamples), samples: 100
Measuring 50ms per sample (~10s per function)

| name            | time median | CI +      | CI −      | spread +  | spread −  | op/s | batch |
| --------------- | ----------- | --------- | --------- | --------- | --------- | ---- | ----- |
| decode_large_v1 | 2.9242μs    | +0.0122μs | −0.0097μs | +0.3445μs | −0.0478μs | 342k | 20k   |
| decode_large_v2 | 2.5299μs    | +0.0077μs | −0.0064μs | +0.1689μs | −0.0361μs | 395k | 20k   |
| decode_large_v3 | 2.0064μs    | +0.0077μs | −0.0079μs | +0.2349μs | −0.0721μs | 498k | 50k   |

Significance: Kruskal–Wallis H test, α = 0.05; post-hoc: Conover–Iman pairwise (Holm-corrected, m=3)
The difference is statistically significant:

|     | #   | name            | 1            | 2            | 3            |
| --- | --- | --------------- | ------------ | ------------ | ------------ |
| 🐢  | 1   | decode_large_v1 |              | 13.5% slower | 31.4% slower |
|     | 2   | decode_large_v2 | 15.6% faster |              | 20.7% slower |
| 🐇  | 3   | decode_large_v3 | 45.7% faster | 26.1% faster |              |

Effect sizes (Cliff's δ): 1.00 large for every pair

## With small deck code

Confidence interval: 95% bootstrap-percentile of the median (1,000 resamples), samples: 100
Measuring 50ms per sample (~10s per function)

| name            | time median | CI +      | CI −      | spread +  | spread −  | op/s | batch |
| --------------- | ----------- | --------- | --------- | --------- | --------- | ---- | ----- |
| decode_small_v1 | 1.5335μs    | +0.0060μs | −0.0078μs | +0.1521μs | −0.0296μs | 652k | 50k   |
| decode_small_v2 | 1.2604μs    | +0.0043μs | −0.0047μs | +0.1602μs | −0.0306μs | 793k | 50k   |
| decode_small_v3 | 1.0561μs    | +0.0058μs | −0.0050μs | +0.0764μs | −0.0280μs | 947k | 50k   |

Significance: Kruskal–Wallis H test, α = 0.05; post-hoc: Conover–Iman pairwise (Holm-corrected, m=3)
The difference is statistically significant:

|     | #   | name            | 1            | 2            | 3            |
| --- | --- | --------------- | ------------ | ------------ | ------------ |
| 🐢  | 1   | decode_small_v1 |              | 17.8% slower | 31.1% slower |
|     | 2   | decode_small_v2 | 21.7% faster |              | 16.2% slower |
| 🐇  | 3   | decode_small_v3 | 45.2% faster | 19.3% faster |              |

Effect sizes (Cliff's δ): v1–v2 0.98 large, v1–v3 1.00 large, v2–v3 1.00 large

## var int check

Confidence interval: 95% bootstrap-percentile of the median (1,000 resamples), samples: 100
Measuring 50ms per sample (~10s per function)

| name           | time median | CI +      | CI −      | spread +  | spread −  | op/s | batch |
| -------------- | ----------- | --------- | --------- | --------- | --------- | ---- | ----- |
| var_int_pop    | 2.6452μs    | +0.0128μs | −0.0096μs | +0.2448μs | −0.0385μs | 378k | 20k   |
| var_int_decode | 1.4844μs    | +0.0039μs | −0.0032μs | +0.2414μs | −0.0527μs | 674k | 50k   |

Significance: Mann–Whitney U test (two-sided, tie-corrected), α = 0.05
Effect size: Cliff's δ = 1.00 (large) — the faster wins 100% of random run pairs
The difference is statistically significant:

|     | #   | name           | 1            | 2            |
| --- | --- | -------------- | ------------ | ------------ |
| 🐢  | 1   | var_int_pop    |              | 43.9% slower |
| 🐇  | 2   | var_int_decode | 78.2% faster |              |
