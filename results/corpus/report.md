# Stage corpus

- Run: 2026-12-03T19:18:42.875Z
- BPMNscript: untagged 515b0f9b327e1564da4d9a996332f6e6dc951460
- Operaton: 2.1.0 (operaton/operaton:2.1.0@sha256:0843bc2b4cedf1d01fdc965203f8c213c3d63a810d49c43fc141608a6f9bb813)
- Evaluation repository: 349ba0e4af6253821db6419be2e27d1cb07da0f4

## Frame and decay

Frame 10.5281/zenodo.5903352 (version 2.0.0), sha256 b784daf986b3885b03c47ba9c0445da8ce090ff3d221ad79f8e901b1691cf5cb.
Acquired from 2026-10-17T20:18:21.847Z to 2026-10-18T14:18:52.862Z.

| Frame | Count |
| --- | ---: |
| Rows | 327436 |
| Distinct contents | 74989 |
| Repositories | 17466 |

| Repository and branch | Count |
| --- | ---: |
| resolved | 15550 (89.3%) |
| branch missing | 139 (0.8%) |
| unavailable | 1726 (9.9%) |
| Total | 17415 |

| Content | Count |
| --- | ---: |
| intact | 65546 (87.4%) |
| changed | 823 (1.1%) |
| missing | 1792 (2.4%) |
| unavailable | 6827 (9.1%) |
| Total | 74988 |
| Placeholder rows (no file, not counted above) | 4543 |

## Screening

| Step | Count |
| --- | ---: |
| Intact contents | 65546 |
| screened out: empty | 0 |
| screened out: no-candidate | 57372 |
| screened out: unparseable | 227 |
| screened out: no-executable-process | 528 |
| screened out: no-extension-usage | 927 |
| Prefiltered | 6492 |
| Not deployed (INVALID_INPUT) | 432 |
| Contains an element Operaton fails on whenever a run reaches it (ALWAYS_FAILS) | 114 |
| Deployed, sent through the round trip (population) | 5946 |

## Outcomes

Each cell is a count and its share of the deployable population at that level.
Raw weights every content by its frame copies, SHA-1 counts distinct contents, and structural counts structural groups, a group whose members disagree counting each member.

| Category | Raw | SHA-1 | Structural |
| --- | ---: | ---: | ---: |
| EQUIVALENT | 3514 (23.2%) | 1819 (30.6%) | 1769 (30.5%) |
| EQUIVALENT_BY_EXCEPTION | 11147 (73.5%) | 3811 (64.1%) | 3730 (64.3%) |
| DIVERGENT | 425 (2.8%) | 263 (4.4%) | 245 (4.2%) |
| OUT_OF_SCOPE | 45 (0.3%) | 25 (0.4%) | 25 (0.4%) |
| TOOL_ERROR | 35 (0.2%) | 28 (0.5%) | 28 (0.5%) |
| Total | 15166 | 5946 | 5797 |

| Pass rate | Raw | SHA-1 | Structural |
| --- | ---: | ---: | ---: |
| pass: equivalent, nothing dropped that Operaton reads | 14661 (96.7%) | 5630 (94.7%) | 5499 (94.9%) |

| Exception | Raw | SHA-1 | Structural |
| --- | ---: | ---: | ---: |
| (ii) gateway-names | 161 (1.1%) | 95 (1.6%) | 93 (1.6%) |
| (iii) pass-through-gateways | 2414 (15.9%) | 1459 (24.5%) | 1432 (24.7%) |
| (vi) implicit-end | 100 (0.7%) | 39 (0.7%) | 37 (0.6%) |
| (vii) uncontrolled-flow | 1031 (6.8%) | 710 (11.9%) | 694 (12.0%) |
| (ix) nested-forks | 2 (0.0%) | 2 (0.0%) | 2 (0.0%) |
| (xi) derived-name | 9002 (59.4%) | 2511 (42.2%) | 2461 (42.5%) |
| (xii) unreachable | 130 (0.9%) | 72 (1.2%) | 72 (1.2%) |
| (xiii) single-token-inclusive-join | 50 (0.3%) | 35 (0.6%) | 35 (0.6%) |

| Divergence | Raw | SHA-1 |
| --- | ---: | ---: |
| DIVERGENT, every difference has a warning | 278 (1.8%) | 182 (3.1%) |
| DIVERGENT, some difference has no warning | 147 (1.0%) | 81 (1.4%) |
| DIVERGENT, warned, not matched to elements | 0 (0.0%) | 0 (0.0%) |

## Size bands

| Band | Level | EQUIVALENT | EQUIVALENT_BY_EXCEPTION | DIVERGENT | OUT_OF_SCOPE | TOOL_ERROR | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1-10 | Raw | 3048 | 8970 | 146 | 22 | 1 | 12187 |
| 1-10 | SHA-1 | 1545 | 2578 | 50 | 9 | 1 | 4183 |
| 1-10 | Structural | 1500 | 2525 | 49 | 9 | 1 | 4084 |
| 11-25 | Raw | 397 | 1658 | 116 | 17 | 16 | 2204 |
| 11-25 | SHA-1 | 236 | 892 | 84 | 10 | 13 | 1235 |
| 11-25 | Structural | 232 | 871 | 83 | 10 | 13 | 1209 |
| 26-50 | Raw | 65 | 435 | 125 | 3 | 12 | 640 |
| 26-50 | SHA-1 | 35 | 281 | 102 | 3 | 9 | 430 |
| 26-50 | Structural | 34 | 274 | 86 | 3 | 9 | 406 |
| 51+ | Raw | 4 | 84 | 38 | 3 | 6 | 135 |
| 51+ | SHA-1 | 3 | 60 | 27 | 3 | 5 | 98 |
| 51+ | Structural | 3 | 60 | 27 | 3 | 5 | 98 |

## Structural groups

| Structural groups | Count |
| --- | ---: |
| Contents without a structural key (SHA-1 only) | 25 |
| Groups of several contents counted once | 124 |
| Groups split because their members disagree | 1 |

## Always fails

Originals that deploy but contain an element Operaton fails on whenever a run reaches it, filtered out before the round trip and outside every rate.

| Always fails, by shape | Raw | SHA-1 | First row |
| --- | ---: | ---: | ---: |
| flow-condition-without-opener | 140 | 83 | SequenceFlow_078z1nm fails whenever a run reaches it (flow-condition-without-opener) |
| flow-condition-text-around-template | 8 | 8 | SequenceFlow_1gksusp fails whenever a run reaches it (flow-condition-text-around-template) |
| flow-condition-empty | 4 | 4 | Flow_1ide6mi fails whenever a run reaches it (flow-condition-empty) |
| conditional-event-condition-without-opener | 2 | 1 | IntermediateThrowEvent_09t3sn9 fails whenever a run reaches it (conditional-event-condition-without-opener) |
| conditional-event-condition-text-around-template | 0 | 0 | - |
| conditional-event-condition-empty | 0 | 0 | - |
| completion-condition-without-opener | 0 | 0 | - |
| completion-condition-text-around-template | 0 | 0 | - |
| completion-condition-empty | 0 | 0 | - |
| delegate-expression-not-one-template | 13 | 6 | PrepareOrderServiceTask fails whenever a run reaches it (delegate-expression-not-one-template) |
| task-listener-blank-class | 5 | 1 | userTask fails whenever a run reaches it (task-listener-blank-class) |
| task-property-without-dst | 18 | 3 | theTask fails whenever a run reaches it (task-property-without-dst) |
| task-property-link-without-src | 0 | 0 | - |
| task-date-unreadable | 2 | 2 | Task_0yei3sa fails whenever a run reaches it (task-date-unreadable) |
| task-priority-not-a-number | 0 | 0 | - |
| loop-cardinality-text-around-template | 0 | 0 | - |
| transaction-without-start | 0 | 0 | - |
| class-name-holding-expression | 10 | 6 | Task_1q1b38a fails whenever a run reaches it (class-name-holding-expression) |

## Refusals

| Refusal | Raw | SHA-1 |
| --- | ---: | ---: |
| UnsupportedGatewayShapeError: it waits for a token on each of its N incoming flows | 8 | 5 |
| UnsupportedCallActivityError: its 'operaton:out' has no 'source' | 12 | 2 |
| UnsupportedEventFeatureError: it reuses an error code with another message | 3 | 2 |
| UnsupportedEventFeatureError: its expression has a result variable | 2 | 2 |
| UnsupportedFormFieldConstraintError: cannot hold constraint '...' | 2 | 2 |
| UnsupportedCallActivityError: it has no 'calledElement' or 'operaton:caseRef' | 1 | 1 |
| UnsupportedConditionExpressionError: its body is not a valid expression | 1 | 1 |
| UnsupportedConditionExpressionError: its script's language is unknown | 3 | 1 |
| UnsupportedEventFeatureError: its condition is empty | 1 | 1 |
| UnsupportedEventFeatureError: its timer's 'timeDate' is empty | 1 | 1 |
| UnsupportedExtensionFormError: N 'operaton:inputParameter' children share 'name="EmailSubject"' | 1 | 1 |
| UnsupportedExtensionFormError: N 'operaton:outputParameter' children share 'name="addInfo"' | 1 | 1 |
| UnsupportedExtensionFormError: form field '...' has an unusable default | 2 | 1 |
| UnsupportedExtensionFormError: its parameter script's language is unknown | 1 | 1 |
| UnsupportedFormFieldConstraintError: has a non-integer '...' limit | 1 | 1 |
| UnsupportedServiceTaskFormError: business rule task '...' cannot be imported: its 'operaton:decisionRef' is empty | 4 | 1 |
| UnsupportedServiceTaskFormError: service task '...' cannot be imported: it is external but has no 'operaton:topic' | 1 | 1 |

## Divergence kinds

| Divergence kind | Raw | SHA-1 |
| --- | ---: | ---: |
| only-a:sequenceFlow | 415 | 255 |
| only-b:sequenceFlow | 356 | 223 |
| only-a:exclusiveGateway | 197 | 143 |
| only-b:exclusiveGateway | 182 | 133 |
| only-a:parallelGateway | 67 | 43 |
| only-b:parallelGateway | 92 | 35 |
| only-a:eventBasedGateway | 57 | 32 |
| only-a:inclusiveGateway | 68 | 29 |
| only-a:serviceTask | 41 | 28 |
| startEvent.routeOrder | 45 | 28 |
| userTask.routeOrder | 41 | 28 |
| exclusiveGateway.routeOrder | 34 | 24 |
| only-b:eventBasedGateway | 32 | 24 |
| serviceTask.routeOrder | 43 | 22 |
| only-a:intermediateCatchEvent | 46 | 21 |
| only-a:endEvent | 20 | 18 |
| only-a:userTask | 26 | 18 |
| exclusiveGateway.defaultFlowId | 11 | 7 |
| only-a:boundaryEvent | 8 | 7 |
| only-a:task | 9 | 7 |
| only-b:intermediateCatchEvent | 22 | 6 |
| only-a:callActivity | 8 | 5 |
| only-b:inclusiveGateway | 10 | 5 |
| only-a:intermediateThrowEvent | 5 | 4 |
| only-a:receiveTask | 4 | 4 |
| only-a:subProcess | 6 | 4 |
| only-b:endEvent | 14 | 4 |
| scriptTask.routeOrder | 4 | 4 |
| dropped what Operaton reads | 3 | 3 |
| boundaryEvent.routeOrder | 2 | 2 |
| callActivity.routeOrder | 2 | 2 |
| only-a:scriptTask | 2 | 2 |
| sequenceFlow.takeListeners | 2 | 2 |
| userTask.defaultFlowId | 2 | 2 |
| boundaryEvent.defaultFlowId | 1 | 1 |
| intermediateCatchEvent.routeOrder | 1 | 1 |
| parallelGateway.name | 2 | 1 |
| scriptTask.defaultFlowId | 1 | 1 |
| sequenceFlow.conditionExpression | 1 | 1 |
| startEvent.name | 2 | 1 |
| subProcess.routeOrder | 4 | 1 |
| task.routeOrder | 1 | 1 |

## Tool errors

| Step | Raw | SHA-1 |
| --- | ---: | ---: |
| build | 35 | 28 |

## Information loss

| Inventory | Raw | SHA-1 |
| --- | ---: | ---: |
| Compared rows | 15086 | 5893 |
| Layout regenerated | 9432 | 4959 |
| Ids replaced | 13576 | 5659 |
| Gateway labels dropped | 101 | 84 |
| Labels preserved | 58282 of 79154 | 33722 of 47378 |
