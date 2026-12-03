# Stage generated

- Run: 2026-12-03T17:59:01.847Z
- BPMNscript: untagged 515b0f9b327e1564da4d9a996332f6e6dc951460
- Evaluation repository: 349ba0e4af6253821db6419be2e27d1cb07da0f4

| Category | Count |
| --- | ---: |
| EQUIVALENT | 5938 |
| EQUIVALENT_BY_EXCEPTION | 47 |
| DIVERGENT | 3 |
| OUT_OF_SCOPE | 0 |
| TOOL_ERROR | 0 |
| INVALID_INPUT | 12 |
| ALWAYS_FAILS | 0 |
| Total | 6000 |

| Pass rate | Count |
| --- | ---: |
| pass: equivalent, nothing dropped that Operaton reads | 5985 (99.9%) |

| Exception | Count |
| --- | ---: |
| (ii) gateway-names | 0 |
| (iii) pass-through-gateways | 14 |
| (vi) implicit-end | 26 |
| (vii) uncontrolled-flow | 15 |
| (ix) nested-forks | 0 |
| (xi) derived-name | 0 |
| (xii) unreachable | 0 |
| (xiii) single-token-inclusive-join | 0 |

| Divergence | Count |
| --- | ---: |
| DIVERGENT, every difference has a warning | 0 |
| DIVERGENT, some difference has no warning | 3 |
| DIVERGENT, warned, not matched to elements | 0 |

| Always fails, by shape | Count | First row |
| --- | ---: | --- |
| flow-condition-without-opener | 0 | - |
| flow-condition-text-around-template | 0 | - |
| flow-condition-empty | 0 | - |
| conditional-event-condition-without-opener | 0 | - |
| conditional-event-condition-text-around-template | 0 | - |
| conditional-event-condition-empty | 0 | - |
| completion-condition-without-opener | 0 | - |
| completion-condition-text-around-template | 0 | - |
| completion-condition-empty | 0 | - |
| delegate-expression-not-one-template | 0 | - |
| task-listener-blank-class | 0 | - |
| task-property-without-dst | 0 | - |
| task-property-link-without-src | 0 | - |
| task-date-unreadable | 0 | - |
| task-priority-not-a-number | 0 | - |
| loop-cardinality-text-around-template | 0 | - |
| transaction-without-start | 0 | - |
| class-name-holding-expression | 0 | - |

## Ordering: document

- Generated: 2000
- Valid: 1996
- Clean print rate: 1996 of 1996 (100.0%)
- Second print stable: 1996 of 1996 (100.0%)

Categories

- EQUIVALENT: 1989
- EQUIVALENT_BY_EXCEPTION: 7
- INVALID_INPUT: 4

Exceptions

- (vii) uncontrolled-flow: 5
- (iii) pass-through-gateways: 4

Defect classes

| Symptom | Seeds | Example seed |
| --- | ---: | ---: |


## Ordering: reverse

- Generated: 2000
- Valid: 1996
- Clean print rate: 1996 of 1996 (100.0%)
- Second print stable: 1996 of 1996 (100.0%)

Categories

- EQUIVALENT: 1971
- EQUIVALENT_BY_EXCEPTION: 23
- DIVERGENT: 2
- INVALID_INPUT: 4

Exceptions

- (vi) implicit-end: 16
- (vii) uncontrolled-flow: 5
- (iii) pass-through-gateways: 5

Defect classes

| Symptom | Seeds | Example seed |
| --- | ---: | ---: |


## Ordering: shuffled

- Generated: 2000
- Valid: 1996
- Clean print rate: 1996 of 1996 (100.0%)
- Second print stable: 1996 of 1996 (100.0%)

Categories

- EQUIVALENT: 1978
- EQUIVALENT_BY_EXCEPTION: 17
- INVALID_INPUT: 4
- DIVERGENT: 1

Exceptions

- (vi) implicit-end: 10
- (vii) uncontrolled-flow: 5
- (iii) pass-through-gateways: 5

Defect classes

| Symptom | Seeds | Example seed |
| --- | ---: | ---: |

