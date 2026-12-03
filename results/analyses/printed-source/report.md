# Analysis printed-source

- Run: 2026-12-03T19:23:56.614Z
- BPMNscript: untagged eb67eed0bd41152234cd98bf251fbb16803e8d91
- Evaluation repository: 03e7b773c7ab4842e50d49b054cf5c99bb5f151d

Models printed: 8392.
Neither means no goto and no marker.

## Per set

| Group | Models | Neither | Goto | Marker | Dropped edge | Degraded split |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| corpus | 5921 | 4627 (78.1 %) | 1209 (20.4 %) | 237 (4.0 %) | 174 (2.9 %) | 79 (1.3 %) |
| example | 35 | 33 (94.3 %) | 2 (5.7 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| golden | 30 | 24 (80.0 %) | 6 (20.0 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| operaton-examples | 3 | 1 (33.3 %) | 2 (66.7 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| operaton-tests | 2194 | 2050 (93.4 %) | 144 (6.6 %) | 11 (0.5 %) | 1 (0.0 %) | 11 (0.5 %) |
| operaton-other | 153 | 146 (95.4 %) | 7 (4.6 %) | 1 (0.7 %) | 0 (0.0 %) | 1 (0.7 %) |
| camunda-examples | 54 | 53 (98.1 %) | 1 (1.9 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| miwg | 2 | 2 (100.0 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |

## Corpus by size band (flow nodes)

| Group | Models | Neither | Goto | Marker | Dropped edge | Degraded split |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1-10 | 4174 | 3796 (90.9 %) | 372 (8.9 %) | 21 (0.5 %) | 7 (0.2 %) | 14 (0.3 %) |
| 11-25 | 1225 | 689 (56.2 %) | 520 (42.4 %) | 82 (6.7 %) | 47 (3.8 %) | 41 (3.3 %) |
| 26-50 | 427 | 128 (30.0 %) | 242 (56.7 %) | 104 (24.4 %) | 93 (21.8 %) | 18 (4.2 %) |
| 51+ | 95 | 14 (14.7 %) | 75 (78.9 %) | 30 (31.6 %) | 27 (28.4 %) | 6 (6.3 %) |

## By gateways in the original

| Group | Models | Neither | Goto | Marker | Dropped edge | Degraded split |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| corpus, no gateway | 3291 | 3174 (96.4 %) | 117 (3.6 %) | 2 (0.1 %) | 0 (0.0 %) | 2 (0.1 %) |
| corpus, with a gateway | 2630 | 1453 (55.2 %) | 1092 (41.5 %) | 235 (8.9 %) | 174 (6.6 %) | 77 (2.9 %) |
| other sets, no gateway | 1998 | 1916 (95.9 %) | 82 (4.1 %) | 2 (0.1 %) | 0 (0.0 %) | 2 (0.1 %) |
| other sets, with a gateway | 473 | 393 (83.1 %) | 80 (16.9 %) | 10 (2.1 %) | 1 (0.2 %) | 10 (2.1 %) |

Corpus models without a gateway that have a goto: 117, of which 79 only in handler bodies.

## By outcome

| Group | Models | Neither | Goto | Marker | Dropped edge | Degraded split |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| corpus, EQUIVALENT, EQUIVALENT_BY_EXCEPTION | 5630 | 4593 (81.6 %) | 1036 (18.4 %) | 3 (0.1 %) | 3 (0.1 %) | 0 (0.0 %) |
| corpus, DIVERGENT | 263 | 34 (12.9 %) | 145 (55.1 %) | 208 (79.1 %) | 145 (55.1 %) | 72 (27.4 %) |
| corpus, TOOL_ERROR | 28 | 0 (0.0 %) | 28 (100.0 %) | 26 (92.9 %) | 26 (92.9 %) | 7 (25.0 %) |
| other sets, EQUIVALENT, EQUIVALENT_BY_EXCEPTION | 2422 | 2278 (94.1 %) | 144 (5.9 %) | 0 (0.0 %) | 0 (0.0 %) | 0 (0.0 %) |
| other sets, DIVERGENT | 49 | 31 (63.3 %) | 18 (36.7 %) | 12 (24.5 %) | 1 (2.0 %) | 12 (24.5 %) |

## Placement of the gotos

| Set | Gotos | degraded | handler | block | top |
| --- | ---: | ---: | ---: | ---: | ---: |
| corpus | 3378 | 221 (6.5 %) | 707 (20.9 %) | 2008 (59.4 %) | 442 (13.1 %) |
| example | 3 | 0 (0.0 %) | 1 (33.3 %) | 1 (33.3 %) | 1 (33.3 %) |
| golden | 9 | 0 (0.0 %) | 1 (11.1 %) | 6 (66.7 %) | 2 (22.2 %) |
| operaton-examples | 2 | 0 (0.0 %) | 0 (0.0 %) | 1 (50.0 %) | 1 (50.0 %) |
| operaton-tests | 219 | 23 (10.5 %) | 102 (46.6 %) | 82 (37.4 %) | 12 (5.5 %) |
| operaton-other | 9 | 2 (22.2 %) | 1 (11.1 %) | 6 (66.7 %) | 0 (0.0 %) |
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
| dropped edge | 216 | 174 |
| degraded split, was inclusive | 12 | 10 |
| degraded split, was parallel | 96 | 71 |

Models with a degraded split: 79; with both kinds of marker: 16.

### operaton-tests

| Marker | Lines | Models |
| --- | ---: | ---: |
| dropped edge | 1 | 1 |
| degraded split, was inclusive | 1 | 1 |
| degraded split, was parallel | 10 | 10 |

Models with a degraded split: 11; with both kinds of marker: 1.

### operaton-other

| Marker | Lines | Models |
| --- | ---: | ---: |
| degraded split, was parallel | 1 | 1 |

Models with a degraded split: 1; with both kinds of marker: 0.
