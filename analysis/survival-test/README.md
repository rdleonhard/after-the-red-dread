# Which organisms survived the extinction of 550 million years ago

*This check was proposed and run by Claude (Anthropic) on 21 December 2026. It is not the author's claim. It uses the public dataset of [Evans et al. 2022](https://doi.org/10.1073/pnas.2207475119), whose authors were not writing about this conjecture.*

## The question

Evans and colleagues found that survivors of the extinction had a large surface for their volume, and read this as a sign of low oxygen. The same survivors also stood above the sea floor. Robert Leonhard's account has an animal on the sea floor consuming what it could reach. If height above the floor predicted survival apart from surface area, that would favour a cause acting on the floor. If surface area predicted survival apart from height, that would favour oxygen.

## The answer

The two cannot be separated with these data.

| White Sea genera | Survived into the Nama interval |
| --- | --- |
| All | 14 of 70 |
| On the sea floor | 4 of 50 |
| Raised above it | 10 of 18 |
| Low or intermediate surface for volume | 1 of 30 |
| High surface for volume | 10 of 20 |
| Mobile | 1 of 20 |
| Sessile | 12 of 43 |

Height and surface area each predict survival strongly (Fisher exact P = 0.0001 and 0.0002). Every raised genus that was scored for surface area was scored high, so there is no raised genus with a low surface to compare. Among high-surface genera, raised ones survived more often than floor-level ones (8 of 13 against 2 of 7), which is not significant (P = 0.35). Among floor-level genera, high-surface ones survived more often (2 of 7 against 1 of 30, P = 0.09).

The one mobile genus that survived is *Kimberella*.

## A second count: water depth

Run the same day, after the author asked whether anything was lost that falling oxygen should not have touched.

| White Sea genera | Survived |
| --- | --- |
| Reaching the shoreline zone | 7 of 33 |
| Not reaching it | 7 of 37 |
| Known only from the shoreline zone | 2 of 19 |
| Known only from the slope and deep basin | 0 of 3 |

Depth made no difference (Fisher exact P = 1.0). Thirteen of the 20 mobile genera reached the shoreline zone. If oxygen failed from deep water upward, the shoreline should have been a refuge, and it was not. If oxygen fell in the air, no depth was safe, so this count does not exclude low oxygen.

```
python3 -I depth_test.py pnas.2207475119.sd01.xlsx > results_depth.txt
```

## Limits

- The counts are small and the scoring of each genus is the original authors' judgement. Twenty genera were not scored for surface area.
- Several comparisons were made without correction. The P values are descriptive.
- The original authors used a different test on the same table and reported surface area, height and largest size as significant for survivors.
- Absence from younger rocks is not proof of extinction at that date.

## To rerun

The data file is Dataset S1 of the article (`pnas.2207475119.sd01.xlsx`), available with the article at the publisher or at Europe PMC (PMC9674242). It is not copied here.

```
python3 -I survival_test.py pnas.2207475119.sd01.xlsx > results.txt
```
