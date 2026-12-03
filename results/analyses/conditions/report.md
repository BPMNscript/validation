# Analysis conditions

- Run: 2026-12-03T19:23:09.131Z
- BPMNscript: untagged 515b0f9b327e1564da4d9a996332f6e6dc951460
- Evaluation repository: 03e7b773c7ab4842e50d49b054cf5c99bb5f151d

Divergent corpus models: 263.
With a condition or route-order difference: 24.
With no other kind of difference: 0.

## Conditions (1 models, 1 flows)

Each differing flow has one cause.

| Cause | Models | Flows |
| --- | ---: | ---: |
| unclassified | 1 | 1 |

## Warnings per cause

An import warning is a `rewritten` or `behaviourChanged` warning on the original flow behind a differing flow.
A print warning is the printer's dropped-condition warning on that flow's source, counted only where the rebuild lacks the condition.
The original flow is found by its ids for 0 flows, by the comparison's key of an original gateway for 0, and by its condition for 1.
0 flows match several original flows with different warnings and are counted as ambiguous.

| Cause | Import | Print | Both | None | Ambiguous |
| --- | ---: | ---: | ---: | ---: | ---: |
| unclassified | 0 | 0 | 0 | 1 | 0 |

Import warnings of every category on those flows:

| Cause | Warnings | Flows |
| --- | --- | ---: |
| unclassified | none | 1 |

## Loop gateways whose exit condition is dropped

| Measure | Count |
| --- | ---: |
| loop gateways | 0 |
| models with a dropped loop-exit condition | 0 |
| gateways with exactly two routes, both conditioned, no default | 0 |
| gateways whose exit is the second route | 0 |

## Route order (24 models, 30 gateways)

A gateway can have several causes, one per route.

| Cause | Models | Gateways |
| --- | ---: | ---: |
| target gateway keyed differently | 24 | 27 |
| unclassified | 4 | 5 |

| Measure | Count |
| --- | ---: |
| gateways with more than one cause | 2 |
| gateways whose routes are reordered | 0 |
| models with both kinds of difference | 1 |
| models whose every difference is the `#{}` to `${}` rewrite | 0 |
| models with a cause that has no warning (whitespace, decimal) | 0 |
| of those, models where it is the only cause | 0 |

## Divergent models per cause (both kinds of difference)

| Cause | Models |
| --- | ---: |
| target gateway keyed differently | 24 |
| unclassified | 4 |
