# Stage miwg

- Run: 2026-12-03T17:59:24.050Z
- BPMNscript: untagged eb67eed0bd41152234cd98bf251fbb16803e8d91
- Operaton: 2.1.0 (operaton/operaton:2.1.0@sha256:0843bc2b4cedf1d01fdc965203f8c213c3d63a810d49c43fc141608a6f9bb813)
- Evaluation repository: 349ba0e4af6253821db6419be2e27d1cb07da0f4

| Category | Count |
| --- | ---: |
| EQUIVALENT | 1 |
| EQUIVALENT_BY_EXCEPTION | 1 |
| DIVERGENT | 0 |
| OUT_OF_SCOPE | 20 |
| TOOL_ERROR | 0 |
| INVALID_INPUT | 0 |
| ALWAYS_FAILS | 0 |
| Total | 22 |

| Pass rate | Count |
| --- | ---: |
| pass: equivalent, nothing dropped that Operaton reads | 2 (9.1%) |

| Exception | Count |
| --- | ---: |
| (ii) gateway-names | 0 |
| (iii) pass-through-gateways | 0 |
| (vi) implicit-end | 0 |
| (vii) uncontrolled-flow | 0 |
| (ix) nested-forks | 0 |
| (xi) derived-name | 1 |
| (xii) unreachable | 0 |
| (xiii) single-token-inclusive-join | 0 |

| Divergence | Count |
| --- | ---: |
| DIVERGENT, every difference has a warning | 0 |
| DIVERGENT, some difference has no warning | 0 |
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

Models: 22
Conformant: 2

| Model | Category | Exceptions | Conformant | Refused construct or failing step | Rebuild deploys |
| --- | --- | --- | --- | --- | --- |
| A.1.0 | EQUIVALENT_BY_EXCEPTION | (xi) derived-name | yes | - | yes |
| A.2.0 | OUT_OF_SCOPE | - | no | UnsupportedGatewayShapeError | - |
| A.2.1 | OUT_OF_SCOPE | - | no | UnsupportedConditionExpressionError | - |
| A.3.0 | OUT_OF_SCOPE | - | no | UnsupportedEventFeatureError | - |
| A.4.0 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| A.4.1 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| B.1.0 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| B.2.0 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| C.1.0 | OUT_OF_SCOPE | - | no | UnsupportedServiceTaskFormError | - |
| C.1.1 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| C.10.0 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| C.2.0 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| C.3.0 | OUT_OF_SCOPE | - | no | UnsupportedEventFeatureError | - |
| C.4.0 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| C.5.0 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| C.6.0 | OUT_OF_SCOPE | - | no | UnsupportedEventFeatureError | - |
| C.7.0 | OUT_OF_SCOPE | - | no | UnsupportedServiceTaskFormError | - |
| C.8.0 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| C.8.1 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| C.9.0 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |
| C.9.1 | EQUIVALENT | - | yes | - | yes |
| C.9.2 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |

| Refusal | Count | Models |
| --- | ---: | --- |
| UnsupportedDocumentError: none of its N processes is marked 'isExecutable="true"' | 7 | A.4.0, A.4.1, B.1.0, B.2.0, C.2.0, C.4.0, C.5.0 |
| UnsupportedDocumentError: it declares a 'bpmn:import' of type 'http://www.omg.org/spec/BPMN/20100524/MODEL' | 2 | C.9.0, C.9.2 |
| UnsupportedDocumentError: it declares a 'bpmn:import' of type 'https://www.omg.org/spec/DMN/20191111/MODEL/' | 2 | C.8.0, C.8.1 |
| UnsupportedEventFeatureError: it has no start event | 2 | A.3.0, C.3.0 |
| UnsupportedServiceTaskFormError: service task '...' cannot be imported: it has no implementation | 2 | C.1.0, C.7.0 |
| UnsupportedConditionExpressionError: its script is empty | 1 | A.2.1 |
| UnsupportedDocumentError: it declares a 'bpmn:import' of type 'http://www.w3.org/2001/XMLSchema' | 1 | C.1.1 |
| UnsupportedDocumentError: it declares a 'bpmn:import' of type 'https://www.omg.org/spec/SDMN/' | 1 | C.10.0 |
| UnsupportedEventFeatureError: the caught message has no name | 1 | C.6.0 |
| UnsupportedGatewayShapeError: Exclusive Gateway '...' has outgoing sequence flow '...' without condition which is not the default flow. | 1 | A.2.0 |
