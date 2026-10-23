# Analysis conditions

- Run: 2026-10-23T11:58:18.902Z
- BPMNscript: v0.1.1 4989a312f8a63b55fe801ba94320f4c6a74d3611
- Evaluation repository: b0cbca119f245d55750d6d484b6861def7e69171

Divergent corpus models: 921.
With a condition or route-order difference: 489.
With no other kind of difference: 297.

## Conditions (469 models, 1076 flows)

Each differing flow has one cause.

| Cause | Models | Flows |
| --- | ---: | ---: |
| `#{}` becomes `${}` | 295 | 651 |
| loop exit dropped, the exit becomes the default | 100 | 118 |
| bare text wrapped in `${}` | 56 | 224 |
| only route out of a task or event dropped | 13 | 43 |
| loop exit into a gateway | 11 | 12 |
| whitespace trimmed | 9 | 15 |
| parallel branch dropped | 3 | 6 |
| zero-fraction decimal | 2 | 5 |
| event-based branch dropped | 1 | 2 |
| unclassified | 0 | 0 |

## Warnings per cause

An import warning is a `rewritten` or `behaviourChanged` warning on the original flow behind a differing flow.
A print warning is the printer's dropped-condition warning on that flow's source, counted only where the rebuild lacks the condition.
The original flow is found by its ids for 39 flows, by the comparison's key of an original gateway for 1022, and by its condition for 13.
2 flows match several original flows with different warnings and are counted as ambiguous.

| Cause | Import | Print | Both | None | Ambiguous |
| --- | ---: | ---: | ---: | ---: | ---: |
| `#{}` becomes `${}` | 649 | 0 | 0 | 0 | 2 |
| loop exit dropped, the exit becomes the default | 0 | 100 | 18 | 0 | 0 |
| bare text wrapped in `${}` | 224 | 0 | 0 | 0 | 0 |
| only route out of a task or event dropped | 0 | 11 | 32 | 0 | 0 |
| loop exit into a gateway | 0 | 10 | 2 | 0 | 0 |
| whitespace trimmed | 0 | 0 | 0 | 15 | 0 |
| parallel branch dropped | 0 | 6 | 0 | 0 | 0 |
| zero-fraction decimal | 4 | 0 | 0 | 1 | 0 |
| event-based branch dropped | 0 | 2 | 0 | 0 | 0 |

Import warnings of every category on those flows:

| Cause | Warnings | Flows |
| --- | --- | ---: |
| `#{}` becomes `${}` | documentation, label, rewritten | 2 |
| `#{}` becomes `${}` | extensionAttribute, label, rewritten | 78 |
| `#{}` becomes `${}` | label, rewritten | 509 |
| `#{}` becomes `${}` | rewritten | 60 |
| loop exit dropped, the exit becomes the default | behaviourChanged | 12 |
| loop exit dropped, the exit becomes the default | behaviourChanged, extensionAttribute | 1 |
| loop exit dropped, the exit becomes the default | extensionAttribute, label | 1 |
| loop exit dropped, the exit becomes the default | label | 66 |
| loop exit dropped, the exit becomes the default | label, rewritten | 5 |
| loop exit dropped, the exit becomes the default | none | 33 |
| bare text wrapped in `${}` | behaviourChanged | 161 |
| bare text wrapped in `${}` | behaviourChanged, extensionAttribute | 5 |
| bare text wrapped in `${}` | behaviourChanged, extensionAttribute, label | 3 |
| bare text wrapped in `${}` | behaviourChanged, label | 55 |
| only route out of a task or event dropped | behaviourChanged, label | 1 |
| only route out of a task or event dropped | extensionAttribute, label | 1 |
| only route out of a task or event dropped | label | 3 |
| only route out of a task or event dropped | none | 7 |
| only route out of a task or event dropped | rewritten | 31 |
| loop exit into a gateway | label | 7 |
| loop exit into a gateway | label, rewritten | 2 |
| loop exit into a gateway | none | 3 |
| whitespace trimmed | label | 13 |
| whitespace trimmed | none | 2 |
| parallel branch dropped | none | 6 |
| zero-fraction decimal | extensionAttribute, label | 1 |
| zero-fraction decimal | label, rewritten | 3 |
| zero-fraction decimal | rewritten | 1 |
| event-based branch dropped | none | 2 |

## Loop gateways whose exit condition is dropped

| Measure | Count |
| --- | ---: |
| loop gateways | 130 |
| models with a dropped loop-exit condition | 110 |
| gateways with exactly two routes, both conditioned, no default | 130 |
| gateways whose exit is the second route | 130 |

## Route order (439 models, 648 gateways)

A gateway can have several causes, one per route.

| Cause | Models | Gateways |
| --- | ---: | ---: |
| `#{}` becomes `${}` | 272 | 391 |
| loop exit dropped, the exit becomes the default | 100 | 118 |
| bare text wrapped in `${}` | 48 | 98 |
| loop exit into a gateway | 11 | 12 |
| whitespace trimmed | 5 | 6 |
| zero-fraction decimal | 1 | 2 |
| target gateway keyed differently | 29 | 32 |
| unclassified | 0 | 0 |

| Measure | Count |
| --- | ---: |
| gateways with more than one cause | 11 |
| gateways whose routes are reordered | 0 |
| models with both kinds of difference | 419 |
| models whose every difference is the `#{}` to `${}` rewrite | 248 |
| models with a cause that has no warning (whitespace, decimal) | 11 |
| of those, models where it is the only cause | 9 |

## Divergent models per cause (both kinds of difference)

| Cause | Models |
| --- | ---: |
| `#{}` becomes `${}` | 295 |
| loop exit dropped, the exit becomes the default | 100 |
| bare text wrapped in `${}` | 56 |
| only route out of a task or event dropped | 13 |
| loop exit into a gateway | 11 |
| whitespace trimmed | 9 |
| parallel branch dropped | 3 |
| zero-fraction decimal | 2 |
| event-based branch dropped | 1 |
| target gateway keyed differently | 29 |
| unclassified | 0 |
