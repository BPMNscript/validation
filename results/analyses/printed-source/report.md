# Analysis printed-source

- Run: 2026-10-23T11:50:31.972Z
- BPMNscript: v0.1.1 4989a312f8a63b55fe801ba94320f4c6a74d3611
- Evaluation repository: f2dcc733ea73fe0c46716f1f5937bed956aa8723

Models printed: 7156.
Neither means no goto and no marker.

## Per set

| Group | Models | Neither | Goto | Marker | Dropped edge | Degraded split |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| corpus | 4946 | 3912 (79.1 %) | 953 (19.3 %) | 236 (4.8 %) | 149 (3.0 %) | 105 (2.1 %) |
| example | 32 | 30 (93.8 %) | 2 (6.3 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| golden | 25 | 19 (76.0 %) | 6 (24.0 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| operaton-examples | 3 | 1 (33.3 %) | 2 (66.7 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| operaton-tests | 1966 | 1829 (93.0 %) | 137 (7.0 %) | 11 (0.6 %) | 1 (0.1 %) | 11 (0.6 %) |
| operaton-other | 131 | 126 (96.2 %) | 5 (3.8 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| camunda-examples | 51 | 50 (98.0 %) | 1 (2.0 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| miwg | 2 | 2 (100.0 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |

## Corpus by size band (flow nodes)

| Group | Models | Neither | Goto | Marker | Dropped edge | Degraded split |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1-10 | 3744 | 3379 (90.3 %) | 359 (9.6 %) | 31 (0.8 %) | 9 (0.2 %) | 24 (0.6 %) |
| 11-25 | 854 | 453 (53.0 %) | 385 (45.1 %) | 73 (8.5 %) | 43 (5.0 %) | 37 (4.3 %) |
| 26-50 | 295 | 72 (24.4 %) | 169 (57.3 %) | 117 (39.7 %) | 82 (27.8 %) | 43 (14.6 %) |
| 51+ | 53 | 8 (15.1 %) | 40 (75.5 %) | 15 (28.3 %) | 15 (28.3 %) | 1 (1.9 %) |

## By gateways in the original

| Group | Models | Neither | Goto | Marker | Dropped edge | Degraded split |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| corpus, no gateway | 2880 | 2765 (96.0 %) | 115 (4.0 %) | 6 (0.2 %) | 0 (0.0 %) | 6 (0.2 %) |
| corpus, with a gateway | 2066 | 1147 (55.5 %) | 838 (40.6 %) | 230 (11.1 %) | 149 (7.2 %) | 99 (4.8 %) |
| other sets, no gateway | 1807 | 1726 (95.5 %) | 81 (4.5 %) | 2 (0.1 %) | 0 (0.0 %) | 2 (0.1 %) |
| other sets, with a gateway | 403 | 331 (82.1 %) | 72 (17.9 %) | 9 (2.2 %) | 1 (0.2 %) | 9 (2.2 %) |

Corpus models without a gateway that have a goto: 115, of which 71 only in handler bodies.

## By outcome

| Group | Models | Neither | Goto | Marker | Dropped edge | Degraded split |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| corpus, EQUIVALENT, EQUIVALENT_BY_EXCEPTION | 3858 | 3374 (87.5 %) | 484 (12.5 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| corpus, DIVERGENT | 921 | 456 (49.5 %) | 386 (41.9 %) | 203 (22.0 %) | 123 (13.4 %) | 92 (10.0 %) |
| corpus, TOOL_ERROR | 167 | 82 (49.1 %) | 83 (49.7 %) | 33 (19.8 %) | 26 (15.6 %) | 13 (7.8 %) |
| other sets, EQUIVALENT, EQUIVALENT_BY_EXCEPTION | 2074 | 1954 (94.2 %) | 120 (5.8 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| other sets, DIVERGENT | 136 | 103 (75.7 %) | 33 (24.3 %) | 11 (8.1 %) | 1 (0.7 %) | 11 (8.1 %) |

## Placement of the gotos

| Set | Gotos | degraded | handler | block | top |
| --- | ---: | ---: | ---: | ---: | ---: |
| corpus | 2674 | 392 (14.7 %) | 508 (19.0 %) | 1443 (54.0 %) | 331 (12.4 %) |
| example | 3 | 0 (0.0 %) | 1 (33.3 %) | 1 (33.3 %) | 1 (33.3 %) |
| golden | 9 | 0 (0.0 %) | 1 (11.1 %) | 6 (66.7 %) | 2 (22.2 %) |
| operaton-examples | 2 | 0 (0.0 %) | 0 (0.0 %) | 1 (50.0 %) | 1 (50.0 %) |
| operaton-tests | 212 | 23 (10.8 %) | 94 (44.3 %) | 85 (40.1 %) | 10 (4.7 %) |
| operaton-other | 5 | 0 (0.0 %) | 1 (20.0 %) | 4 (80.0 %) | 0 (0.0 %) |
| camunda-examples | 1 | 0 (0.0 %) | 0 (0.0 %) | 1 (100.0 %) | 0 (0.0 %) |

## Spot check

These corpus models were inspected by hand.
They show each placement, not how often it occurs.

| Model | Placement | Verdict |
| --- | --- | --- |
| 4cdcb1cb941073c35e88d5ac98304e7cd2e2adfa | top level | A loop whose back edge is the gateway's default flow and whose exit is conditioned; no loop form of the DSL expresses it. |
| 878c21f430b18a9f21582b35183a53396edc73cb | inside a block | A loop tested in the middle of its body; no loop form expresses it without duplicating an activity. |
| e25f364f6ecc283388eb0dad3c0ad3b956a9d94a | inside a block | Foldable into an if with an early end; the catalogue does not recognise the join. |
| 2aef6528a98d73ae9d0b008647ddb10c7ff861c5 | event handler | The handler body rejoins the flow, which the handler syntax prints as a goto. |
| c9c612bb1fe1187070226f2f3880fb588c225a8c | degraded chain | Two unconditioned flows to one end event, a parallel split without a join; no block form is faithful. |

## Markers by kind

### corpus

| Marker | Lines | Models |
| --- | ---: | ---: |
| dropped edge | 196 | 149 |
| degraded split, was inclusive | 114 | 49 |
| degraded split, was parallel | 72 | 60 |

Models with a degraded split: 105; with both kinds of marker: 18.

### operaton-tests

| Marker | Lines | Models |
| --- | ---: | ---: |
| dropped edge | 1 | 1 |
| degraded split, was inclusive | 1 | 1 |
| degraded split, was parallel | 10 | 10 |

Models with a degraded split: 11; with both kinds of marker: 1.
