# Stage corpus

- Run: 2026-10-19T22:39:36.850Z
- BPMNscript: v0.1.1 4989a312f8a63b55fe801ba94320f4c6a74d3611
- Operaton: 2.1.0 (operaton/operaton:2.1.0@sha256:0843bc2b4cedf1d01fdc965203f8c213c3d63a810d49c43fc141608a6f9bb813)
- Evaluation repository: 82231f056bb518acaff1131b6f0bcd1a2e6287c2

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
| Deployed as written (population) | 6060 |
| Not deployed (INVALID_INPUT) | 432 |

## Outcomes

Each cell is a count and its share of the deployable population at that level.
Raw weights every content by its frame copies, SHA-1 counts distinct contents, and structural counts structural groups, a group whose members disagree counting each member.

| Category | Raw | SHA-1 | Structural |
| --- | ---: | ---: | ---: |
| EQUIVALENT | 104 (0.7%) | 31 (0.5%) | 31 (0.5%) |
| EQUIVALENT_BY_EXCEPTION | 10721 (69.8%) | 3827 (63.2%) | 3735 (63.0%) |
| DIVERGENT | 1741 (11.3%) | 921 (15.2%) | 887 (15.0%) |
| OUT_OF_SCOPE | 2562 (16.7%) | 1114 (18.4%) | 1114 (18.8%) |
| TOOL_ERROR | 240 (1.6%) | 167 (2.8%) | 164 (2.8%) |
| Total | 15368 | 6060 | 5931 |

| Exception | Raw | SHA-1 | Structural |
| --- | ---: | ---: | ---: |
| (ii) gateway-names | 876 (5.7%) | 500 (8.3%) | 484 (8.2%) |
| (iii) pass-through-gateways | 1060 (6.9%) | 640 (10.6%) | 626 (10.6%) |
| (v) expression-parse-trees | 568 (3.7%) | 356 (5.9%) | 352 (5.9%) |
| (vi) default-history-time-to-live | 10687 (69.5%) | 3803 (62.8%) | 3711 (62.6%) |
| (vii) implicit-end | 544 (3.5%) | 147 (2.4%) | 146 (2.5%) |
| (viii) uncontrolled-flow | 413 (2.7%) | 286 (4.7%) | 281 (4.7%) |
| (ix) unconditioned-last-route | 48 (0.3%) | 34 (0.6%) | 33 (0.6%) |
| (x) nested-forks | 3 (0.0%) | 3 (0.0%) | 3 (0.1%) |
| (viii) uncontrolled-flow, engine error at the inserted gateway | 26 (0.2%) | 17 (0.3%) | 17 (0.3%) |

| Divergence | Raw | SHA-1 |
| --- | ---: | ---: |
| DIVERGENT, every difference has a warning | 1375 (8.9%) | 787 (13.0%) |
| DIVERGENT, some difference has no warning | 366 (2.4%) | 134 (2.2%) |

## Size bands

| Band | Level | EQUIVALENT | EQUIVALENT_BY_EXCEPTION | DIVERGENT | OUT_OF_SCOPE | TOOL_ERROR | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1-10 | Raw | 104 | 9625 | 905 | 1532 | 121 | 12287 |
| 1-10 | SHA-1 | 31 | 3245 | 388 | 493 | 80 | 4237 |
| 1-10 | Structural | 31 | 3161 | 378 | 493 | 78 | 4141 |
| 11-25 | Raw | 0 | 968 | 516 | 725 | 71 | 2280 |
| 11-25 | SHA-1 | 0 | 501 | 305 | 426 | 48 | 1280 |
| 11-25 | Structural | 0 | 495 | 301 | 426 | 47 | 1269 |
| 26-50 | Raw | 0 | 121 | 269 | 236 | 32 | 658 |
| 26-50 | SHA-1 | 0 | 75 | 192 | 146 | 28 | 441 |
| 26-50 | Structural | 0 | 73 | 172 | 146 | 28 | 419 |
| 51+ | Raw | 0 | 7 | 51 | 69 | 16 | 143 |
| 51+ | SHA-1 | 0 | 6 | 36 | 49 | 11 | 102 |
| 51+ | Structural | 0 | 6 | 36 | 49 | 11 | 102 |

## Structural groups

| Structural groups | Count |
| --- | ---: |
| Contents without a structural key (SHA-1 only) | 1114 |
| Groups of several contents counted once | 104 |
| Groups split because their members disagree | 1 |

## Refusals

| Refusal | Raw | SHA-1 |
| --- | ---: | ---: |
| UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: an 'operaton:connector' element | 577 | 357 |
| UnsupportedCollaborationError: N executable processes | 227 | 144 |
| UnsupportedEventFeatureError: a message definition must reference a 'bpmn:Message' root with a non-empty name | 270 | 119 |
| UnsupportedEventFeatureError: boundary event '...' compensates '...' through the handler '...' its 'bpmn:association' targets | 292 | 107 |
| UnsupportedConditionExpressionError: it declares 'language="groovy"' | 55 | 35 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="oneTaskCase"' and no 'calledElement' | 163 | 26 |
| UnsupportedExtensionFormError: 'operaton:formField' '...' names a variable the script cannot spell | 31 | 24 |
| UnsupportedEventFeatureError: a conditional definition sets 'operaton:variableName' | 33 | 18 |
| UnsupportedConditionExpressionError: it declares 'language="JavaScript"' | 16 | 14 |
| UnsupportedServiceTaskFormError: send task '...' uses an unsupported execution form: an 'operaton:connector' element | 19 | 14 |
| UnsupportedVariableNameError: its 'operaton:in' source names the variable 'true', which BPMNscript cannot write back unchanged | 17 | 11 |
| UnsupportedEventFeatureError: 'isForCompensation="true"' marks '...' as the handler a 'bpmn:association' targets from boundary event '...' on '...' | 26 | 8 |
| UnsupportedLoopCharacteristicsError: it names 'user' for each run to see, which BPMNscript cannot write back unchanged | 17 | 8 |
| UnsupportedExtensionFormError: 'operaton:inputParameter' '...' names a variable the script cannot spell | 25 | 7 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="ReviewInvoiceCase"' and no 'calledElement' | 52 | 6 |
| UnsupportedEventFeatureError: 'attachedToRef="SubProcess_1"' does not name a plain task, user task, service task, send task, business rule task, receive task, script task, subprocess, attempt block, or call activity that is itself a flow element of this same container | 7 | 5 |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:taskListener' names an external resource ('registerTaskFormData.js') | 5 | 5 |
| UnsupportedConditionExpressionError: it declares 'language="javascript"' | 4 | 4 |
| UnsupportedVariableNameError: its 'operaton:in' source names the variable '"true"', which BPMNscript cannot write back unchanged | 6 | 4 |
| UnsupportedVariableNameError: its 'operaton:in' target names the variable 'pre SET headers String $['Content-Type']', which BPMNscript cannot write back unchanged | 4 | 4 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="VerifyInvoiceCase"' and no 'calledElement' | 7 | 3 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="neuantragspruefung-leben"' and no 'calledElement' | 8 | 3 |
| UnsupportedConditionExpressionError: it declares 'language="Groovy"' | 4 | 3 |
| UnsupportedEventFeatureError: a compensation boundary event is not imported | 15 | 3 |
| UnsupportedEventFeatureError: a compensation definition targets one activity by reference ('activityRef="WriteToListTask"') | 3 | 3 |
| UnsupportedEventFeatureError: a process cannot start on an error | 4 | 3 |
| UnsupportedEventFeatureError: a thrown message carries a connector | 5 | 3 |
| UnsupportedEventFeatureError: its message reference ('messageRef="testMessage1"') names no 'bpmn:Message' root | 18 | 3 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('#{scriptPath}') | 10 | 3 |
| UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: 'operaton:type="mail"' without a 'text' or '...' field | 18 | 3 |
| UnsupportedVariableNameError: its 'operaton:in' source names the variable '"1610"', which BPMNscript cannot write back unchanged | 5 | 3 |
| UnsupportedCallActivityError: 'calledElementBinding="versionTag"' pins a version tag | 6 | 2 |
| UnsupportedCallActivityError: an 'operaton:out' carries none of the recognized shapes | 12 | 2 |
| UnsupportedCallActivityError: it names 'operaton:calledElementTenantId="${ calledElementTenantIdProvider.resolveTenantId(execution) }"' | 11 | 2 |
| UnsupportedCallActivityError: it names 'operaton:calledElementTenantId="${calledElementTenantIdProvider.resolveTenantId(execution)}"' | 5 | 2 |
| UnsupportedCallActivityError: it names 'operaton:calledElementTenantId="${tenantId}"' | 2 | 2 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="VerifyInvoiceCaseCMIS"' and no 'calledElement' | 5 | 2 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="applicationCheck"' and no 'calledElement' | 5 | 2 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="neuantragspruefung"' and no 'calledElement' | 2 | 2 |
| UnsupportedEventFeatureError: it stores the caught message in 'Error RisikoKlasse Model', which BPMNscript cannot write back unchanged | 2 | 2 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('Example.dmn10.xml') | 4 | 2 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://script1.js') | 2 | 2 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://scripts/check_address.groovy') | 2 | 2 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://scripts/internal/init.groovy') | 6 | 2 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://sendMail.groovy') | 2 | 2 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('org/camunda/bpm/example/xqueryexample/example.xquery') | 7 | 2 |
| UnsupportedServiceTaskFormError: business rule task '...' uses an unsupported execution form: it names 'operaton:decisionRefTenantId="#{execution.tenantId}"' | 2 | 2 |
| UnsupportedServiceTaskFormError: send task '...' uses an unsupported execution form: 'operaton:type="mail"' without a 'text' or '...' field | 12 | 2 |
| UnsupportedVariableNameError: its 'operaton:in' source names the variable 'false', which BPMNscript cannot write back unchanged | 4 | 2 |
| UnsupportedVariableNameError: its 'operaton:in' target names the variable 'post EXTRACT response String $['etag']', which BPMNscript cannot write back unchanged | 2 | 2 |
| UnsupportedCallActivityError: it names 'operaton:calledElementTenantId="aTenant"' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:calledElementTenantId="tenant2"' | 5 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="#{oneTaskCase}"' and no 'calledElement' | 6 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="${oneTaskCase}"' and no 'calledElement' | 6 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="CMMN_ref_called"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="CaseDiagnosis"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="Case_1x2mean"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="Case_PrepareInterview_Skype"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="Case_PrepareRequest"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="Case_SampleSubCase"' and no 'calledElement' | 4 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="Case_Sit_Exam"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="DoSomeCase"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="ExampleCase"' and no 'calledElement' | 2 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="Infoveranstaltung1"' and no 'calledElement' | 3 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="TestCasePlan"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="case_planner"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="learningagreement-check"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="one${'TaskCase'}"' and no 'calledElement' | 6 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="subject_application"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="test-case-model"' and no 'calledElement' | 1 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="twoTaskCase"' and no 'calledElement' | 6 | 1 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="underwriting"' and no 'calledElement' | 6 | 1 |
| UnsupportedConditionExpressionError: it declares 'language="${day<3}"' | 3 | 1 |
| UnsupportedConditionExpressionError: it declares 'language="Javascript"' | 1 | 1 |
| UnsupportedConditionExpressionError: it declares 'language="groovy"' with 'operaton:resource="deployment://org/camunda/bpm/engine/test/bpmn/sequenceflow/condition-left.groovy"' | 6 | 1 |
| UnsupportedConditionExpressionError: it declares 'language="javaScript"' | 4 | 1 |
| UnsupportedConditionExpressionError: it declares 'language="lxs"' with 'operaton:resource="lxs('checkPatientOrder', lorder)"' | 1 | 1 |
| UnsupportedConditionExpressionError: it declares 'language="lxs"' with 'operaton:resource="lxs(x)"' | 1 | 1 |
| UnsupportedConditionExpressionError: it declares 'language="py"' | 1 | 1 |
| UnsupportedErrorMappingError: the 'operaton:errorEventDefinition' carries no expression | 1 | 1 |
| UnsupportedEventFeatureError: 'isForCompensation="true"' marks this activity as excluded from normal flow | 2 | 1 |
| UnsupportedEventFeatureError: a compensation definition targets one activity by reference ('activityRef="Activity_0xjml7a"') | 1 | 1 |
| UnsupportedEventFeatureError: a compensation definition targets one activity by reference ('activityRef="Activity_1h9403z"') | 1 | 1 |
| UnsupportedEventFeatureError: a compensation definition targets one activity by reference ('activityRef="Activity_1t6v7gj"') | 1 | 1 |
| UnsupportedEventFeatureError: a compensation definition targets one activity by reference ('activityRef="DeductCredit_ServiceTask"') | 1 | 1 |
| UnsupportedEventFeatureError: a compensation definition targets one activity by reference ('activityRef="OrderCarTask"') | 1 | 1 |
| UnsupportedEventFeatureError: a compensation definition targets one activity by reference ('activityRef="SubProcess_1g1p9lg"') | 1 | 1 |
| UnsupportedEventFeatureError: a compensation definition targets one activity by reference ('activityRef="activity"') | 6 | 1 |
| UnsupportedEventFeatureError: a compensation definition targets one activity by reference ('activityRef="executeOpenstackAction"') | 2 | 1 |
| UnsupportedEventFeatureError: a conditional definition must carry a condition with a non-empty body | 1 | 1 |
| UnsupportedEventFeatureError: error roots '...' both declare code '...' but disagree about the thrown message | 1 | 1 |
| UnsupportedEventFeatureError: it stores the caught code in '208', which BPMNscript cannot write back unchanged | 5 | 1 |
| UnsupportedEventFeatureError: it stores the caught code in 'escalation Code', which BPMNscript cannot write back unchanged | 1 | 1 |
| UnsupportedEventFeatureError: it stores the caught message in 'Error inserting rows in the database', which BPMNscript cannot write back unchanged | 1 | 1 |
| UnsupportedEventFeatureError: it stores the caught message in 'Invalid Inputs', which BPMNscript cannot write back unchanged | 1 | 1 |
| UnsupportedEventFeatureError: it stores the caught message in 'Noticia Reprovada', which BPMNscript cannot write back unchanged | 1 | 1 |
| UnsupportedEventFeatureError: it stores the caught message in 'greska pri registraciji', which BPMNscript cannot write back unchanged | 2 | 1 |
| UnsupportedEventFeatureError: its message reference ('messageRef="Message_1g60ivb"') names no 'bpmn:Message' root | 1 | 1 |
| UnsupportedEventFeatureError: its message reference ('messageRef="tns:message_146"') names no 'bpmn:Message' root | 22 | 1 |
| UnsupportedEventFeatureError: its message reference ('messageRef="tns:newInvoice"') names no 'bpmn:Message' root | 6 | 1 |
| UnsupportedEventFeatureError: the 'timeDate' of a timer definition has an empty body | 1 | 1 |
| UnsupportedExtensionFormError: 'operaton:outputParameter' '...' names a variable the script cannot spell | 1 | 1 |
| UnsupportedExtensionFormError: N 'operaton:outputParameter' children share 'name="addInfo"' | 1 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('#{onePlusOneBean.getDeploymentResource()}') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('#{scriptPath}') | 24 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('${onePlusOneBean.getClasspathResource()}') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('${onePlusOneBean.getResource()}') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('${scriptPath}') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('classpath://org/camunda/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('deployment://org/camunda/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('org/camunda/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('#{onePlusOneBean.getClasspathResource()}') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('#{onePlusOneBean.getResource()}') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('#{scriptPath}') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('${onePlusOneBean.getDeploymentResource()}') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('${scriptPath}') | 24 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('/script/extractOutput.js') | 1 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('classpath://org/camunda/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('deployment://org/camunda/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('org/camunda/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 12 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:executionListener' names an external resource ('cities.js') | 1 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:executionListener' names an external resource ('classpath://org/camunda/bpm/engine/test/bpmn/executionlistener/executionListener.groovy') | 7 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:executionListener' names an external resource ('classpath://org/camunda/bpm/engine/test/examples/bpmn/executionlistener/executionListener.groovy') | 5 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:executionListener' names an external resource ('debug.groovy') | 1 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:executionListener' names an external resource ('deployment://start_event.js') | 1 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:executionListener' names an external resource ('org/camunda/bpm/example/xsltexample/readXmlFile.groovy') | 7 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:taskListener' names an external resource ('org/camunda/bpm/engine/test/bpmn/tasklistener/taskListener.groovy') | 7 | 1 |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:taskListener' names an external resource ('org/camunda/bpm/engine/test/examples/bpmn/tasklistener/taskListener.groovy') | 5 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('#{scriptReouurceBean.getReource()}') | 3 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('${scriptPath}') | 12 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('${scriptResourceBean.getClasspathResource()}') | 6 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('${scriptResourceBean.getDeploymentResource()}') | 6 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('${scriptResourceBean.getResource()}') | 6 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('/scripts/google/google_auth.js') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('check-data.js') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('classpath://CamundaScriptResourceTest.examplescript.js') | 11 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('classpath://js/sendPaymentApproval.js') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('classpath://org/camunda/bpm/engine/test/bpmn/scripttask/greeting.py') | 6 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('classpath://org/camunda/bpm/engine/test/bpmn/scripttask/notexisting.py') | 6 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('classpath://org/camunda/bpm/engine/test/bpmn/scripttask/unknownImport.groovy') | 6 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://abcd.groovy') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://bpmn/3_ExternalScriptTest/file.js') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://csv-writer.js') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://drive.js') | 2 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://get_interfaces.py') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://order.js') | 2 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://org/camunda/bpm/engine/test/bpmn/scripttask/greeting.py') | 6 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://org/camunda/bpm/engine/test/bpmn/scripttask/notexisting.py') | 6 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://parseScript.js') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://rsaEncrypt.js') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://rsaSignedObject.js') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://script.js') | 2 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://sendRedis.js') | 2 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://wf1-script1.py') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('groovy/ClearSMS.groovy') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('org/camunda/bpm/engine/test/bpmn/scripttask/greeting.py') | 6 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('org/camunda/bpm/engine/test/dmn/Example.dmn10.xml') | 3 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('org/camunda/bpm/engine/test/dmn/scripttask/DmnScriptTaskTest.dmn10.xml') | 1 | 1 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('script.js') | 1 | 1 |
| UnsupportedLoopCharacteristicsError: it names '${invoice}' for each run to see, which BPMNscript cannot write back unchanged | 1 | 1 |
| UnsupportedLoopCharacteristicsError: it names '${reviwersId}' for each run to see, which BPMNscript cannot write back unchanged | 1 | 1 |
| UnsupportedLoopCharacteristicsError: it names '${vertraege}' for each run to see, which BPMNscript cannot write back unchanged | 1 | 1 |
| UnsupportedServiceTaskFormError: business rule task '...' uses an unsupported execution form: 'decisionRefBinding="versionTag"' pins a version tag | 5 | 1 |
| UnsupportedServiceTaskFormError: business rule task '...' uses an unsupported execution form: it names 'operaton:decisionRefTenantId="${calledDecisionTenantIdProvider.resolveTenantId(execution)}"' | 2 | 1 |
| UnsupportedServiceTaskFormError: business rule task '...' uses an unsupported execution form: it names 'operaton:decisionRefTenantId="approved"' | 2 | 1 |
| UnsupportedServiceTaskFormError: business rule task '...' uses an unsupported execution form: it names 'operaton:decisionRefTenantId="aprovacao"' | 1 | 1 |
| UnsupportedServiceTaskFormError: send task '...' uses an unsupported execution form: 'operaton:type="mail"' without a '...' or 'html' field | 6 | 1 |
| UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: 'operaton:type="external"' without an 'operaton:topic' | 1 | 1 |
| UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: 'operaton:type="mail"' without a '...' or 'html' field | 6 | 1 |
| UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: no execution discriminator | 1 | 1 |
| UnsupportedVariableNameError: its 'operaton:in' source names the variable '1610', which BPMNscript cannot write back unchanged | 1 | 1 |
| UnsupportedVariableNameError: its 'operaton:in' target names the variable 'post EXTRACT response string $['name']', which BPMNscript cannot write back unchanged | 1 | 1 |
| UnsupportedVariableNameError: its 'operaton:out' target names the variable 'var', which BPMNscript cannot write back unchanged | 5 | 1 |

## Divergence kinds

| Divergence kind | Raw | SHA-1 |
| --- | ---: | ---: |
| sequenceFlow.conditionExpression | 812 | 469 |
| exclusiveGateway.routeOrder | 756 | 439 |
| only-b:sequenceFlow | 566 | 340 |
| only-a:sequenceFlow | 549 | 335 |
| only-b:exclusiveGateway | 392 | 268 |
| only-a:exclusiveGateway | 267 | 186 |
| exclusiveGateway.defaultFlowId | 199 | 111 |
| process.errorDecls | 206 | 95 |
| only-a:inclusiveGateway | 89 | 39 |
| only-a:parallelGateway | 67 | 38 |
| only-b:parallelGateway | 99 | 35 |
| only-a:serviceTask | 31 | 20 |
| only-a:eventBasedGateway | 36 | 18 |
| serviceTask.defaultFlowId | 31 | 18 |
| startEvent.executionListeners | 22 | 18 |
| only-a:intermediateCatchEvent | 37 | 16 |
| only-b:inclusiveGateway | 26 | 15 |
| only-a:endEvent | 34 | 14 |
| exclusiveGateway.documentation | 21 | 13 |
| only-b:eventBasedGateway | 14 | 12 |
| userTask.taskListeners | 31 | 11 |
| only-b:endEvent | 37 | 10 |
| only-a:subProcess | 18 | 9 |
| receiveTask.inputParameters | 79 | 9 |
| only-a:userTask | 17 | 8 |
| only-b:subProcess | 14 | 8 |
| scriptTask.code | 9 | 7 |
| serviceTask.outputParameters | 61 | 7 |
| only-b:intermediateCatchEvent | 22 | 6 |
| only-a:boundaryEvent | 7 | 4 |
| only-a:scriptTask | 5 | 4 |
| process.escalationDecls | 6 | 4 |
| serviceTask.documentation | 11 | 4 |
| serviceTask.inputParameters | 7 | 4 |
| boundaryEvent.executionListeners | 4 | 3 |
| endEvent.executionListeners | 4 | 3 |
| serviceTask.executionListeners | 3 | 3 |
| userTask.executionListeners | 3 | 3 |
| userTask.loop.cardinality | 12 | 3 |
| userTask.outputParameters | 7 | 3 |
| intermediateCatchEvent.eventDefinition.condition | 4 | 2 |
| only-a:receiveTask | 2 | 2 |
| subProcess.loop.cardinality | 7 | 2 |
| userTask.inputParameters | 2 | 2 |
| userTask.loop.completionCondition | 3 | 2 |
| callActivity.executionListeners | 4 | 1 |
| callActivity.loop.cardinality | 1 | 1 |
| only-a:callActivity | 1 | 1 |
| only-a:intermediateThrowEvent | 1 | 1 |
| only-a:task | 1 | 1 |
| receiveTask.defaultFlowId | 1 | 1 |
| serviceTask.loop.cardinality | 1 | 1 |
| startEvent.defaultFlowId | 2 | 1 |
| subProcess.defaultFlowId | 1 | 1 |
| task.inputParameters | 1 | 1 |
| userTask.defaultFlowId | 1 | 1 |

## Tool errors

| Step | Raw | SHA-1 |
| --- | ---: | ---: |
| print | 240 | 167 |

## Rebuild deploys among equivalent rows

| Rebuild deploys | Raw | SHA-1 |
| --- | ---: | ---: |
| yes | 10825 | 3858 |

## Information loss

| Inventory | Raw | SHA-1 |
| --- | ---: | ---: |
| Compared rows | 12566 | 4779 |
| Layout regenerated | 7637 | 3962 |
| Ids replaced | 11171 | 4562 |
| Gateway labels dropped | 1711 | 1013 |
| Labels preserved | 42739 of 55245 | 23749 of 32128 |
