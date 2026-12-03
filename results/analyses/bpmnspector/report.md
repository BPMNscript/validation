# Analysis bpmnspector

- Run: 2026-12-03T19:23:05.857Z
- BPMNscript: untagged eb67eed0bd41152234cd98bf251fbb16803e8d91
- Evaluation repository: 03e7b773c7ab4842e50d49b054cf5c99bb5f151d

Tool: BPMNspector 1.1.0 (release jar, sha256 2bf1b40aabe376327ed641a5494deba602a8715d097d7cffab77d8b69b60a506), with jaxb-api 2.3.1 (sha1 8531ad5ac454cc2deb9d4d32c40c4d7451939b5d).
Java: openjdk version "21.0.10" 2026-01-20 LTS.
Checks: all three rule groups (XSD, references, extensions).
Inputs: the golden files of the pinned BPMNscript checkout and the MIWG reference models.

## golden

Valid: 10 of 31.

| Rule | Files | Violations |
| --- | ---: | ---: |
| EXT.013 | 1 | 1 |
| EXT.067 | 3 | 8 |
| EXT.124 | 1 | 2 |
| EXT.125 | 1 | 3 |
| EXT.128 | 13 | 19 |
| EXT.135 | 6 | 8 |
| EXT.143 | 1 | 1 |
| EXT.144 | 1 | 1 |
| REF_EXISTENCE | 5 | 5 |
| REF_TYPE | 1 | 1 |

| Failing files with | Files |
| --- | ---: |
| EXT.128 (operationRef of a message event definition) | 13 |
| REF_EXISTENCE or REF_TYPE (calledElement) | 6 |
| either of the two | 16 |
| neither (compensation-steps, event-handlers, link-events, script-conditions, transactions) | 5 |

| File | Valid | isExecutable | Violations |
| --- | --- | --- | --- |
| bad-service-task-no-binding | yes | true | - |
| boundary-events | no | true | EXT.128 x2, REF_EXISTENCE x1 |
| branch-and-race | no | true | EXT.128 x2 |
| compensation-steps | no | true | EXT.067 x1, EXT.135 x1, EXT.143 x1, EXT.144 x1 |
| compensation | yes | true | - |
| connector | no | true | EXT.128 x1 |
| documentation | no | true | REF_EXISTENCE x1 |
| engine-attributes | no | true | EXT.128 x1, REF_EXISTENCE x1 |
| event-handlers | no | true | EXT.135 x2 |
| event-positions | no | true | EXT.128 x3, EXT.135 x1 |
| event-triggers | no | true | EXT.128 x1, EXT.135 x1 |
| external-task | yes | true | - |
| forms | yes | true | - |
| gateway-settings | no | true | EXT.128 x1 |
| input-output | no | true | EXT.128 x1, REF_EXISTENCE x1 |
| intermediate-catch | no | true | EXT.128 x1 |
| invoice-approval-generated | yes | true | - |
| invoice-approval-handwritten | yes | true | - |
| link-events | no | true | EXT.124 x2, EXT.125 x3, EXT.135 x2 |
| listeners | no | true | EXT.128 x1 |
| mail-and-shell | yes | true | - |
| multiple-starts | no | true | EXT.128 x2 |
| nested-subprocess | yes | true | - |
| process-settings | no | true | EXT.128 x1 |
| repetition | no | true | EXT.067 x6, REF_EXISTENCE x1 |
| review-loop | no | true | REF_TYPE x1 |
| script-conditions | no | true | EXT.013 x1 |
| script-resources | yes | true | - |
| task-kinds | no | true | EXT.128 x2 |
| transactions | no | true | EXT.067 x1, EXT.135 x1 |
| unstructured-goto | yes | true | - |

## miwg

Valid: 7 of 22.

| Rule | Files | Violations |
| --- | ---: | ---: |
| EXT.013 | 1 | 4 |
| EXT.020 | 2 | 7 |
| EXT.024 | 1 | 16 |
| EXT.044 | 1 | 3 |
| EXT.045 | 1 | 3 |
| EXT.048 | 2 | 5 |
| EXT.063 | 2 | 10 |
| EXT.067 | 1 | 1 |
| EXT.076 | 8 | 18 |
| EXT.091 | 3 | 14 |
| EXT.093 | 1 | 1 |
| EXT.094 | 1 | 4 |
| EXT.124 | 1 | 1 |
| EXT.125 | 1 | 1 |
| EXT.127 | 1 | 3 |
| EXT.128 | 4 | 9 |
| REF_EXISTENCE | 3 | 5 |

Valid files with an executable process: 1 of 7 (C.9.1).

| File | Valid | isExecutable | Violations |
| --- | --- | --- | --- |
| A.1.0 | yes | false | - |
| A.2.0 | yes | false | - |
| A.2.1 | no | false | EXT.013 x4 |
| A.3.0 | yes | false | - |
| A.4.0 | yes | false | - |
| A.4.1 | yes | false | - |
| B.1.0 | no | false | EXT.076 x1 |
| B.2.0 | no | false | EXT.076 x1, EXT.124 x1, EXT.125 x1 |
| C.1.0 | no | false, true | EXT.128 x1 |
| C.1.1 | no | true | EXT.076 x3 |
| C.10.0 | no | false | EXT.020 x4, EXT.063 x5, EXT.076 x5, EXT.091 x4 |
| C.2.0 | yes | false | - |
| C.3.0 | no | true | EXT.128 x2 |
| C.4.0 | no | unset | EXT.094 x4 |
| C.5.0 | no | unset | EXT.063 x5, EXT.076 x3 |
| C.6.0 | no | unset | EXT.048 x1 |
| C.7.0 | no | unset | EXT.020 x3, EXT.076 x3, EXT.091 x2 |
| C.8.0 | no | false | EXT.076 x1 |
| C.8.1 | no | true | EXT.024 x16, EXT.044 x3, EXT.045 x3, EXT.048 x4, EXT.076 x1, EXT.091 x8, EXT.093 x1, REF_EXISTENCE x3 |
| C.9.0 | no | true | EXT.127 x3, EXT.128 x4, REF_EXISTENCE x1 |
| C.9.1 | yes | true | - |
| C.9.2 | no | true | EXT.067 x1, EXT.128 x2, REF_EXISTENCE x1 |
