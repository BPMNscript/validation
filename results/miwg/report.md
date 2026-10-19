# Stage miwg

- Run: 2026-10-19T21:52:10.383Z
- BPMNscript: v0.1.1 4989a312f8a63b55fe801ba94320f4c6a74d3611
- Operaton: 2.1.0 (operaton/operaton:2.1.0@sha256:0843bc2b4cedf1d01fdc965203f8c213c3d63a810d49c43fc141608a6f9bb813)
- Evaluation repository: 82231f056bb518acaff1131b6f0bcd1a2e6287c2

| Category | Count |
| --- | ---: |
| EQUIVALENT | 0 |
| EQUIVALENT_BY_EXCEPTION | 2 |
| DIVERGENT | 0 |
| OUT_OF_SCOPE | 20 |
| TOOL_ERROR | 0 |
| INVALID_INPUT | 0 |
| Total | 22 |

| Exception | Count |
| --- | ---: |
| (ii) gateway-names | 0 |
| (iii) pass-through-gateways | 0 |
| (v) expression-parse-trees | 0 |
| (vi) default-history-time-to-live | 2 |
| (vii) implicit-end | 0 |
| (viii) uncontrolled-flow | 0 |
| (ix) unconditioned-last-route | 0 |
| (x) nested-forks | 0 |
| (viii) uncontrolled-flow, engine error at the inserted gateway | 0 |

| Divergence | Count |
| --- | ---: |
| DIVERGENT, every difference has a warning | 0 |
| DIVERGENT, some difference has no warning | 0 |

Models: 22
Conformant: 2

| Model | Category | Exceptions | Conformant | Refused construct or failing step | Rebuild deploys |
| --- | --- | --- | --- | --- | --- |
| A.1.0 | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - | yes |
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
| C.9.1 | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - | yes |
| C.9.2 | OUT_OF_SCOPE | - | no | UnsupportedDocumentError | - |

| Refusal | Count | Models |
| --- | ---: | --- |
| UnsupportedDocumentError: none of its N processes is marked 'isExecutable="true"' | 7 | A.4.0, A.4.1, B.1.0, B.2.0, C.2.0, C.4.0, C.5.0 |
| UnsupportedDocumentError: it declares a 'bpmn:import' of type 'http://www.omg.org/spec/BPMN/20100524/MODEL' | 2 | C.9.0, C.9.2 |
| UnsupportedDocumentError: it declares a 'bpmn:import' of type 'https://www.omg.org/spec/DMN/20191111/MODEL/' | 2 | C.8.0, C.8.1 |
| UnsupportedEventFeatureError: it has no start event | 2 | A.3.0, C.3.0 |
| UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: no execution discriminator | 2 | C.1.0, C.7.0 |
| UnsupportedConditionExpressionError: it declares 'language="http://www.w3.org/1999/XPath"' | 1 | A.2.1 |
| UnsupportedDocumentError: it declares a 'bpmn:import' of type 'http://www.w3.org/2001/XMLSchema' | 1 | C.1.1 |
| UnsupportedDocumentError: it declares a 'bpmn:import' of type 'https://www.omg.org/spec/SDMN/' | 1 | C.10.0 |
| UnsupportedEventFeatureError: a message definition must reference a 'bpmn:Message' root with a non-empty name | 1 | C.6.0 |
| UnsupportedGatewayShapeError: Exclusive Gateway '...' has outgoing sequence flow '...' without condition which is not the default flow. | 1 | A.2.0 |
