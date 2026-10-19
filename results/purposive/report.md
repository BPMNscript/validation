# Stage purposive

- Run: 2026-10-19T21:48:50.683Z
- BPMNscript: v0.1.1 4989a312f8a63b55fe801ba94320f4c6a74d3611
- Operaton: 2.1.0 (operaton/operaton:2.1.0@sha256:0843bc2b4cedf1d01fdc965203f8c213c3d63a810d49c43fc141608a6f9bb813)
- Evaluation repository: 82231f056bb518acaff1131b6f0bcd1a2e6287c2

## example (32)

| Category | Count |
| --- | ---: |
| EQUIVALENT | 32 |
| EQUIVALENT_BY_EXCEPTION | 0 |
| DIVERGENT | 0 |
| OUT_OF_SCOPE | 0 |
| TOOL_ERROR | 0 |
| INVALID_INPUT | 0 |
| Total | 32 |

| Exception | Count |
| --- | ---: |
| (ii) gateway-names | 0 |
| (iii) pass-through-gateways | 0 |
| (v) expression-parse-trees | 0 |
| (vi) default-history-time-to-live | 0 |
| (vii) implicit-end | 0 |
| (viii) uncontrolled-flow | 0 |
| (ix) unconditioned-last-route | 0 |
| (x) nested-forks | 0 |
| (viii) uncontrolled-flow, engine error at the inserted gateway | 0 |

| Divergence | Count |
| --- | ---: |
| DIVERGENT, every difference has a warning | 0 |
| DIVERGENT, some difference has no warning | 0 |

| Model | Deploys as written | Category | Exceptions | Rebuild deploys | Construct or step |
| --- | --- | --- | --- | --- | --- |
| awaiting-confirmation | yes | EQUIVALENT | - | yes | - |
| batch-approval | yes | EQUIVALENT | - | yes | - |
| booking-attempt | yes | EQUIVALENT | - | yes | - |
| card-charge | yes | EQUIVALENT | - | yes | - |
| charge-with-recovery | yes | EQUIVALENT | - | yes | - |
| claim-routing | yes | EQUIVALENT | - | yes | - |
| compensating-saga | yes | EQUIVALENT | - | yes | - |
| empty-batch | yes | EQUIVALENT | - | yes | - |
| engine-extensions | yes | EQUIVALENT | - | yes | - |
| expense-claim | yes | EQUIVALENT | - | yes | - |
| external-task | yes | EQUIVALENT | - | yes | - |
| invoice-approval | yes | EQUIVALENT | - | yes | - |
| loan-approval | yes | EQUIVALENT | - | yes | - |
| loan-approval-kopp | yes | EQUIVALENT | - | yes | - |
| nightly-report | yes | EQUIVALENT | - | yes | - |
| order-dispatch | yes | EQUIVALENT | - | yes | - |
| order-handling | yes | EQUIVALENT | - | yes | - |
| order-intake | yes | EQUIVALENT | - | yes | - |
| order-recovery | yes | EQUIVALENT | - | yes | - |
| order-reminder | yes | EQUIVALENT | - | yes | - |
| order-rework | yes | EQUIVALENT | - | yes | - |
| outage-notice | yes | EQUIVALENT | - | yes | - |
| parallel-approval | yes | EQUIVALENT | - | yes | - |
| plan-selection | yes | EQUIVALENT | - | yes | - |
| purchasing | yes | EQUIVALENT | - | yes | - |
| scheduled-audit | yes | EQUIVALENT | - | yes | - |
| script-task | yes | EQUIVALENT | - | yes | - |
| service-delegate | yes | EQUIVALENT | - | yes | - |
| service-expression | yes | EQUIVALENT | - | yes | - |
| stock-alert | yes | EQUIVALENT | - | yes | - |
| support-ticket | yes | EQUIVALENT | - | yes | - |
| task-kinds | yes | EQUIVALENT | - | yes | - |

## golden (26)

| Category | Count |
| --- | ---: |
| EQUIVALENT | 23 |
| EQUIVALENT_BY_EXCEPTION | 2 |
| DIVERGENT | 0 |
| OUT_OF_SCOPE | 0 |
| TOOL_ERROR | 0 |
| INVALID_INPUT | 1 |
| Total | 26 |

| Exception | Count |
| --- | ---: |
| (ii) gateway-names | 2 |
| (iii) pass-through-gateways | 1 |
| (v) expression-parse-trees | 1 |
| (vi) default-history-time-to-live | 0 |
| (vii) implicit-end | 0 |
| (viii) uncontrolled-flow | 2 |
| (ix) unconditioned-last-route | 0 |
| (x) nested-forks | 0 |
| (viii) uncontrolled-flow, engine error at the inserted gateway | 0 |

| Divergence | Count |
| --- | ---: |
| DIVERGENT, every difference has a warning | 0 |
| DIVERGENT, some difference has no warning | 0 |

| Model | Deploys as written | Category | Exceptions | Rebuild deploys | Construct or step |
| --- | --- | --- | --- | --- | --- |
| bad-service-task-no-binding | no | INVALID_INPUT | - | - | - |
| boundary-events | yes | EQUIVALENT | - | yes | - |
| branch-and-race | yes | EQUIVALENT | - | yes | - |
| compensation | yes | EQUIVALENT | - | yes | - |
| documentation | yes | EQUIVALENT | - | yes | - |
| engine-attributes | yes | EQUIVALENT | - | yes | - |
| event-handlers | yes | EQUIVALENT | - | yes | - |
| event-positions | yes | EQUIVALENT | - | yes | - |
| event-triggers | yes | EQUIVALENT | - | yes | - |
| external-task | yes | EQUIVALENT | - | yes | - |
| forms | yes | EQUIVALENT | - | yes | - |
| gateway-settings | yes | EQUIVALENT | - | yes | - |
| input-output | yes | EQUIVALENT | - | yes | - |
| intermediate-catch | yes | EQUIVALENT | - | yes | - |
| invoice-approval-generated | yes | EQUIVALENT | - | yes | - |
| invoice-approval-handwritten | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (viii) uncontrolled-flow | yes | - |
| link-events | yes | EQUIVALENT | - | yes | - |
| listeners | yes | EQUIVALENT | - | yes | - |
| mail-and-shell | yes | EQUIVALENT | - | yes | - |
| multiple-starts | yes | EQUIVALENT | - | yes | - |
| nested-subprocess | yes | EQUIVALENT | - | yes | - |
| repetition | yes | EQUIVALENT | - | yes | - |
| review-loop | yes | EQUIVALENT | - | yes | - |
| task-kinds | yes | EQUIVALENT | - | yes | - |
| transactions | yes | EQUIVALENT | - | yes | - |
| unstructured-goto | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways, (v) expression-parse-trees, (viii) uncontrolled-flow | yes | - |

## operaton-examples (3)

| Category | Count |
| --- | ---: |
| EQUIVALENT | 1 |
| EQUIVALENT_BY_EXCEPTION | 1 |
| DIVERGENT | 1 |
| OUT_OF_SCOPE | 0 |
| TOOL_ERROR | 0 |
| INVALID_INPUT | 0 |
| Total | 3 |

| Exception | Count |
| --- | ---: |
| (ii) gateway-names | 1 |
| (iii) pass-through-gateways | 1 |
| (v) expression-parse-trees | 0 |
| (vi) default-history-time-to-live | 0 |
| (vii) implicit-end | 0 |
| (viii) uncontrolled-flow | 0 |
| (ix) unconditioned-last-route | 0 |
| (x) nested-forks | 0 |
| (viii) uncontrolled-flow, engine error at the inserted gateway | 0 |

| Divergence | Count |
| --- | ---: |
| DIVERGENT, every difference has a warning | 1 |
| DIVERGENT, some difference has no warning | 0 |

| Divergence kind | Count | Examples |
| --- | ---: | --- |
| exclusiveGateway.defaultFlowId | 1 | examples/invoice/src/main/resources/invoice.v2 |
| exclusiveGateway.routeOrder | 1 | examples/invoice/src/main/resources/invoice.v2 |
| sequenceFlow.conditionExpression | 1 | examples/invoice/src/main/resources/invoice.v2 |

| Model | Deploys as written | Category | Exceptions | Rebuild deploys | Construct or step |
| --- | --- | --- | --- | --- | --- |
| examples/invoice/src/main/resources/invoice.v1 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways | yes | - |
| examples/invoice/src/main/resources/invoice.v2 | yes | DIVERGENT | - | yes | - |
| examples/invoice/src/main/resources/reviewInvoice | yes | EQUIVALENT | - | yes | - |

## operaton-tests (2341)

| Category | Count |
| --- | ---: |
| EQUIVALENT | 155 |
| EQUIVALENT_BY_EXCEPTION | 1679 |
| DIVERGENT | 132 |
| OUT_OF_SCOPE | 234 |
| TOOL_ERROR | 0 |
| INVALID_INPUT | 141 |
| Total | 2341 |

| Exception | Count |
| --- | ---: |
| (ii) gateway-names | 37 |
| (iii) pass-through-gateways | 34 |
| (v) expression-parse-trees | 18 |
| (vi) default-history-time-to-live | 1678 |
| (vii) implicit-end | 144 |
| (viii) uncontrolled-flow | 21 |
| (ix) unconditioned-last-route | 1 |
| (x) nested-forks | 2 |
| (viii) uncontrolled-flow, engine error at the inserted gateway | 2 |

| Divergence | Count |
| --- | ---: |
| DIVERGENT, every difference has a warning | 74 |
| DIVERGENT, some difference has no warning | 58 |

| Refusal | Count | Models |
| --- | ---: | --- |
| UnsupportedEventFeatureError: boundary event '...' compensates '...' through the handler '...' its 'bpmn:association' targets | 51 | engine/src/test/resources/org/operaton/bpm/engine/test/api/multitenancy/compensationBoundaryEvent, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.cancelEnd.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.testCompensationCreation.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.testCompensationRemovalOnCancellation.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.testNoCompensationCreatedOnCancellation.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.testTransactionWithCompensation.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testDeleteProcessInstanceWithActiveCompensation.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventHistoryTest.testBoundaryCompensationHandlerHistory.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventHistoryTest.testDefaultCompensationHandlerHistory.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.activityWithCompensationEndEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.compensationMiActivity.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.compensationMiSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testActivityInstanceTreeForMiSubProcessDefaultHandler.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testActivityInstanceTreeWithoutEventScope.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCallActivityCompensationHandler.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateActivityInConcurrentSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateActivityInSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateActivityRef.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateActivityRefMiActivity.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateConcurrentMiActivity.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateMiSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateMiSubprocessVariableSnapshotOfElementVariable.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateMiSubprocessVariableSnapshots.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateParallelSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateParallelSubprocessCompHandlerWaitstate.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateScope.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateSubprocessInsideSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateSubprocessWithBoundaryEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationEndEventWithActivityRef.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationEndEventWithScope.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationInEventSubProcess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationInEventSubProcessActivityRef.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationTriggeredByEventSubProcessActivityRef.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationTriggeredByEventSubProcessInSubProcessActivityRef.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testConcurrentExecutionsAndPendingCompensation.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testConcurrentScopeCompensation.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testExecutionListeners.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testLocalVariablesInEndExecutionListener, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.activityRefOnBoundaryCompensationEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.waitForCompletionOnBoundaryCompensationEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/receivetask/ReceiveTaskTest.multiParallelReceiveTaskCompensate.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testCancelEndConcurrent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testCompensateSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testMultiInstanceTx.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testNestedCancelInner.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testNestedCancelOuter.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testSimpleCase.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testWaitstateCompensationHandler.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testBoundaryCompensateEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/standalone/deploy/BPMNParseListenerTest.testAlterActivityBehaviors.bpmn20 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="oneTaskCase"' and no 'calledElement' | 27 | engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/superProcessWithCaseCallActivity.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/superProcessWithCaseCallActivityInsideSubProcess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivity.testSubProcessLocalInputAllVariables.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivity.testSubProcessLocalInputSingleVariable.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivity.testSubProcessLocalInputSingleVariableExpression.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivity.testSubProcessLocalOutputAllVariables.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivity.testSubProcessLocalOutputSingleVariable.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseAsConstant.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseByDeployment.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseByVersion.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseByVersionAsExpression.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallLatestCase.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCompleteCase.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputAll.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputBusinessKey.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputDifferentBusinessKey.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputSource.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputSourceAsCompositeExpression.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputSourceDifferentTarget.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputSourceExpression.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testOutputAll.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testOutputSource.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testOutputSourceAsCompositeExpression.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testOutputSourceDifferentTarget.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testOutputSourceExpression.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testVariablesRoundtrip.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testCaseCallActivity.bpmn20 |
| UnsupportedEventFeatureError: a message definition must reference a 'bpmn:Message' root with a non-empty name | 18 | engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.intermediateMessageThrowEventWithConnector, engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.messageEndEventWithConnector, engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskSupportTest.messageEndEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskSupportTest.messageIntermediateEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskWithIdTest, engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskWithoutIdTest, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterAndBeforeIntermediateThrowEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterIntermediateThrowEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncEndEventTest.testMultipleAsyncEndEvents.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncIntermediateThrowEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/MessageEndEventTest.testMessageEndEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/MessageEndEventTest.testMessageEndEventServiceTaskBehavior.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageIntermediateThrowEventTest.testSingleIntermediateThrowMessageEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageIntermediateThrowEventTest.testSingleIntermediateThrowMessageEventServiceTaskBehavior.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testMessageEndEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testMessageThrowEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testEvents, test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-findTest |
| UnsupportedCollaborationError: N executable processes | 17 | engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/el/ElTest.testInvalidExpression.bpmn20, engine-plugins/identity-ldap/src/test/resources/org/operaton/bpm/identity/impl/ldap/ProcessDefinitionQueryWithCustomIdentityProviderTest.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testCallActivityWithIncidentsWithoutFailedJobs.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.withCallActivity.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedCallActivity.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedSignalEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/authorization/StartAuthorizationTest.testIdentityLinks.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/authorization/StartAuthorizationTest.testProcessDefinitionList.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/deployment/BpmnDeploymentTest.testMultipleDiagramResourcesProvided.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testRecyclingExecutionWithCallActivity.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialCallActivityWithList.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/FoxFailedJobParseListenerTest.testTimer.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/FoxFailedJobParseListenerTest.testUserTask.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceStateTest.testWithCallActivity, engine/src/test/resources/org/operaton/bpm/engine/test/repository/twoProcesses.bpmn20, test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-findDuplicateNamesOnTaskAndGateway, test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-findInTwoPools |
| UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: an 'operaton:connector' element | 12 | engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorBpmnErrorThrownInScriptResourceNoAsyncAfterJobIsCreated, engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorIdUnknown, engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorInvoked, engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorWithScriptInputOutputMapping, engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorWithSetVariableInOutputMapping, engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorWithThrownExceptionInScriptInputOutputMapping, engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorWithThrownExceptionInScriptResourceInputOutputMapping, engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.followingExceptionIsNotHandledByConnector, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseDefinitionWithDeprecatedActivitiNamespace, qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/connect/PaConnectSupportTest.connectorServiceTask.bpmn20, qa/load-test/src/test/resources/processes/http-only-process, qa/load-test/src/test/resources/processes/item-approval |
| UnsupportedEventFeatureError: a compensation boundary event is not imported | 10 | engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/EventSubscriptionQueryTest.testMultipleEventSubscriptions.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateActivityRefMiSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateConcurrentMiSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateMiSubprocessWithCompensationEventSubProcess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateParallelMiSubprocessWithCompensationEventSubProcess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationEventSubProcess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/compensation_reference-after, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/compensation_reference-before, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseCompensationStartEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testParseWithDI.bpmn20 |
| UnsupportedEventFeatureError: its message reference ('messageRef="tns:newInvoice"') names no 'bpmn:Message' root | 8 | engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/processWithNewInvoiceMessage.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationTest.testMatchingStartEventAndExecution.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationTest.testMessageStartEventCorrelation.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncStartEventTest.testMultipleAsyncStartEvents.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testMessageStartEventAndNoneStartEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testMultipleMessageStartEvents.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testSingleMessageStartEvent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/otherProcessWithNewInvoiceMessage.bpmn20 |
| UnsupportedConditionExpressionError: it declares 'language="groovy"' | 5 | engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptConditionExecutesCommandAfterUserCompletesTask.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptConditionExecutesQueryAfterUserCompletesTask.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testVariableCondition.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/ConditionalScriptSequenceFlowTest.testScriptExpression.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/ConditionalScriptSequenceFlowTest.testScriptExpressionWithNonBooleanResult.bpmn20 |
| UnsupportedEventFeatureError: a conditional definition sets 'operaton:variableName' | 5 | engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/concurrentExecutionVariable.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/concurrentExecutionVariableWithSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/ConditionalStartEventTest.testStartInstanceWithVariableName.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/EventSubProcessStartConditionalEventTest.testNonInterruptingSetMultipleVariableInDelegate.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/EventSubProcessStartConditionalEventTest.testNonInterruptingVariableConditionWithHistory.bpmn20 |
| UnsupportedEventFeatureError: a compensation definition targets one activity by reference ('activityRef="activity"') | 4 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testReceiveTaskCompensationHandler.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testSubprocessCompensationHandler.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testSubprocessCompensationHandlerWithEventSubprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testCompensateTransactionWithEventSubprocess.bpmn20 |
| UnsupportedCallActivityError: 'calledElementBinding="versionTag"' pins a version tag | 3 | engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/call-activities-with-references, engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/dynamic-call-activities, qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiCallActivityVersionTagTest.bpmn20 |
| UnsupportedEventFeatureError: 'isForCompensation="true"' marks '...' as the handler a 'bpmn:association' targets from boundary event '...' on '...' | 3 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/MixedConditionalEventTest.testCompensationWithConditionalEvents, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/InterruptingEventSubProcessTest.testKeepCompensation, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testMultipleCompensationOfCancellationOfMultipleTx.bpmn20 |
| UnsupportedEventFeatureError: its message reference ('messageRef="testMessage1"') names no 'bpmn:Message' root | 3 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveThrowEventTest.testExclusiveThrowEvent, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveThrowEventTest.testExclusiveThrowEventConcurrent, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveThrowEventTest.testNonExclusiveThrowEvent |
| UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: 'operaton:type="mail"' without a 'text' or '...' field | 3 | engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testProcessFromActivitiDesigner.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailServiceTaskTest.testHtmlMail.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailServiceTaskTest.testSendEmail.bpmn20 |
| UnsupportedCallActivityError: an 'operaton:out' carries none of the recognized shapes | 2 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessDataInputOutput.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessDataInputOutputAsExpression.bpmn20 |
| UnsupportedDocumentError: the id '...' is outside what BPMNscript reads | 2 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnParallelMultiInstance.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnSequentialMultiInstance.bpmn20 |
| UnsupportedEventFeatureError: its message reference ('messageRef="tns:message_146"') names no 'bpmn:Message' root | 2 | qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/cfg/invoice-it.bpmn20, qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/invoice-it.bpmn20 |
| UnsupportedExtensionFormError: 'operaton:inputParameter' '...' names a variable the script cannot spell | 2 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputPlainTask.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testThrowErrorInScriptInputOutputMapping |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('#{scriptPath}') | 2 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalClasspathScriptValueAsVariable, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalScriptValueAsVariable |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('${scriptPath}') | 2 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalClasspathScriptValueAsVariable, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalScriptValueAsVariable |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('${scriptPath}') | 2 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInClasspathAsVariable.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInDeploymentAsVariable.bpmn20 |
| UnsupportedServiceTaskFormError: send task '...' uses an unsupported execution form: 'operaton:type="mail"' without a 'text' or '...' field | 2 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailSendTaskTest.testHtmlMail.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailSendTaskTest.testSendEmail.bpmn20 |
| UnsupportedCallActivityError: it names 'operaton:calledElementTenantId="aTenant"' | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/call_activities_with_tenants |
| UnsupportedCallActivityError: it names 'operaton:calledElementTenantId="tenant2"' | 1 | webapps/assembly/src/test/resources/processes/multi-tenancy-call-activity |
| UnsupportedCallActivityError: it names 'operaton:caseRef="#{oneTaskCase}"' and no 'calledElement' | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseAsExpressionStartsWithHash.bpmn20 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="${oneTaskCase}"' and no 'calledElement' | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseAsExpressionStartsWithDollar.bpmn20 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="one${'TaskCase'}"' and no 'calledElement' | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseWithCompositeExpression.bpmn20 |
| UnsupportedCallActivityError: it names 'operaton:caseRef="twoTaskCase"' and no 'calledElement' | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCompletionOfCaseWithTwoTasks.bpmn20 |
| UnsupportedConditionExpressionError: it declares 'language="always-true"' | 1 | qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/scriptengine/PaLocalScriptEngineCallActivityConditionTest.callingProcessScriptConditionalFlow.bpmn20 |
| UnsupportedConditionExpressionError: it declares 'language="feel"' | 1 | qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spin/feel/feel-spin-process |
| UnsupportedConditionExpressionError: it declares 'language="groovy"' with 'operaton:resource="deployment://org/operaton/bpm/engine/test/bpmn/sequenceflow/condition-left.groovy"' | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/ConditionalScriptSequenceFlowTest.testScriptResourceExpression.bpmn20 |
| UnsupportedErrorMappingError: the 'operaton:errorEventDefinition' carries no expression | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.externalTaskWithNestedErrorEventDefinitionEmptyExpression.bpmn20 |
| UnsupportedEventFeatureError: 'isForCompensation="true"' marks this activity as excluded from normal flow | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationEventSubProcessWithActivityRef.bpmn20 |
| UnsupportedEventFeatureError: a compensation definition targets one activity by reference ('activityRef="bookHotel"') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.activityRefOnCompensationEventSubProcess.bpmn20 |
| UnsupportedEventFeatureError: it stores the caught code in '208', which BPMNscript cannot write back unchanged | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerErrorThrowTest.testThrowErrorOnCreateScriptListenerAndCatchOnUserTask.bpmn20 |
| UnsupportedEventFeatureError: its message reference ('messageRef="tns:message"') names no 'bpmn:Message' root | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.messageStart.bpmn20 |
| UnsupportedEventFeatureError: its message reference ('messageRef="tns:newBooking"') names no 'bpmn:Message' root | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/processWithNewBookingMessage.bpmn20 |
| UnsupportedEventFeatureError: its message reference ('messageRef="tns:someMessage"') names no 'bpmn:Message' root | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationTest.testMultipleMessageStartEventsCorrelation.bpmn20 |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('#{onePlusOneBean.getDeploymentResource()}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalDeploymentScriptValueAsBean |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('${onePlusOneBean.getClasspathResource()}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalClasspathScriptValueAsBean |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('${onePlusOneBean.getResource()}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalScriptValueAsBean |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('${scriptPath}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalDeploymentScriptValueAsVariable |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('classpath://org/operaton/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalClasspathScriptValue |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('deployment://org/operaton/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalDeploymentScriptValue |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:inputParameter' '...' names an external resource ('org/operaton/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalScriptValue |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('#{onePlusOneBean.getClasspathResource()}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalClasspathScriptValueAsBean |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('#{onePlusOneBean.getResource()}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalScriptValueAsBean |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('#{scriptPath}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalDeploymentScriptValueAsVariable |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('${onePlusOneBean.getDeploymentResource()}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalDeploymentScriptValueAsBean |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('classpath://org/operaton/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalClasspathScriptValue |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('deployment://org/operaton/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalDeploymentScriptValue |
| UnsupportedExtensionFormError: the 'operaton:script' in 'operaton:outputParameter' '...' names an external resource ('org/operaton/bpm/engine/test/bpmn/iomapping/oneplusone.groovy') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalScriptValue |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:executionListener' names an external resource ('classpath://org/operaton/bpm/engine/test/bpmn/executionlistener/executionListener.groovy') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenerTest.testScriptResourceListener.bpmn20 |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:taskListener' names an external resource ('org/operaton/bpm/engine/test/bpmn/tasklistener/taskListener.groovy') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerTest.testScriptResourceListener.bpmn20 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('#{scriptPath}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testDefaultExternalScriptAsVariable.bpmn20 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('${scriptResourceBean.getClasspathResource()}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInClasspathAsBean.bpmn20 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('${scriptResourceBean.getDeploymentResource()}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInDeploymentAsBean.bpmn20 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('${scriptResourceBean.getResource()}') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testDefaultExternalScriptAsBean.bpmn20 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('classpath://OperatonScriptResourceTest.examplescript.js') | 1 | qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/scriptengine/OperatonScriptResourceTest.exampleprocess |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('classpath://org/operaton/bpm/engine/test/bpmn/scripttask/greeting.py') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInClasspath.bpmn20 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('classpath://org/operaton/bpm/engine/test/bpmn/scripttask/notexisting.py') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptNotFoundInClasspath.bpmn20 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('classpath://org/operaton/bpm/engine/test/bpmn/scripttask/unknownImport.groovy') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testNotExistingImport.bpmn20 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://org/operaton/bpm/engine/test/bpmn/scripttask/greeting.py') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInDeployment.bpmn20 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('deployment://org/operaton/bpm/engine/test/bpmn/scripttask/notexisting.py') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptNotFoundInDeployment.bpmn20 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('foo') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.shouldThrowProcessEngineExceptionWhenOtherResourceIsNotFound.bpmn20 |
| UnsupportedExtensionFormError: the script on '...' names an external resource ('org/operaton/bpm/engine/test/bpmn/scripttask/greeting.py') | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testDefaultExternalScript.bpmn20 |
| UnsupportedServiceTaskFormError: business rule task '...' uses an unsupported execution form: 'decisionRefBinding="versionTag"' pins a version tag | 1 | qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/dmn/BusinessRuleTaskVersionTagTest.bpmn20 |
| UnsupportedServiceTaskFormError: send task '...' uses an unsupported execution form: 'operaton:type="mail"' without a '...' or 'html' field | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailSendTaskTest.testTextMailExpressions.bpmn20 |
| UnsupportedServiceTaskFormError: send task '...' uses an unsupported execution form: an 'operaton:connector' element | 1 | engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.sendTaskWithConnector |
| UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: 'operaton:type="mail"' without a '...' or 'html' field | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailServiceTaskTest.testTextMailExpressions.bpmn20 |
| UnsupportedVariableNameError: its 'operaton:out' target names the variable 'var', which BPMNscript cannot write back unchanged | 1 | qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiBeanCallActivityResolutionTest.callingProcess.bpmn20 |

| Divergence kind | Count | Examples |
| --- | ---: | --- |
| only-b:sequenceFlow | 65 | engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testInvoiceProcessFromBusinessProcessIncubator, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceSuspensionTest.testChildExecutionsSuspendedAfterProcessInstanceSuspend.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testSetProcessDefinitionVersionWithMultipleParents |
| only-a:sequenceFlow | 45 | engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testInvoiceProcessFromBusinessProcessIncubator, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceSuspensionTest.testChildExecutionsSuspendedAfterProcessInstanceSuspend.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testSetProcessDefinitionVersionWithMultipleParents |
| only-b:parallelGateway | 33 | engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceSuspensionTest.testChildExecutionsSuspendedAfterProcessInstanceSuspend.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/ExecutionVariablesTest.testForkWithThreeBranchesAndJoinOfTwoBranchesInclusiveGateway.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterAndBeforeInclusiveGateway.bpmn20 |
| only-b:endEvent | 23 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterServiceTaskMultipleTransitions.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterServiceTaskMultipleTransitionsConcurrent.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testMultipleOutgoingSequenceFlowsOnSubprocess.bpmn20 |
| process.errorDecls | 23 | engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testFindActiveActivityIdProcessWithErrorEventAndSubProcess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.subprocess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.subprocess2ndLevel.bpmn20 |
| only-a:inclusiveGateway | 14 | engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/ExecutionVariablesTest.testForkWithThreeBranchesAndJoinOfTwoBranchesInclusiveGateway.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterAndBeforeInclusiveGateway.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterInclusiveGateway.bpmn20 |
| only-b:exclusiveGateway | 13 | engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testInvoiceProcessFromBusinessProcessIncubator, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/concurrentSubProcessParentVariableAccess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testParallelVariableCondition.bpmn20 |
| sequenceFlow.conditionExpression | 13 | engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/jsonConditionProcess.bpmn20, engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/xmlConditionProcess.bpmn20, engine/src/test/resources/org/operaton/bpm/application/impl/el/ProcessApplicationElResolverTest.callingProcessConditionalFlow.bpmn20 |
| exclusiveGateway.routeOrder | 10 | engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/jsonConditionProcess.bpmn20, engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/xmlConditionProcess.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/form/util/VacationRequest.bpmn20 |
| only-a:parallelGateway | 10 | engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceSuspensionTest.testChildExecutionsSuspendedAfterProcessInstanceSuspend.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testSetProcessDefinitionVersionWithMultipleParents, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testJoin.bpmn20 |
| only-b:inclusiveGateway | 9 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterServiceTaskMultipleTransitions.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testDecideBasedOnBeanMethod.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testDecideBasedOnBeanProperty.bpmn20 |
| callActivity.loop.cardinality | 7 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedParallelCallActivity.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedParallelCallActivityCompletionCondition.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedParallelCallActivityWithTimer.bpmn20 |
| only-a:endEvent | 7 | engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testVariableScope.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testCatchEscalationEventFromCallActivity.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testInterruptingEscalationEventSubprocessWithCallActivity.bpmn20 |
| only-a:eventBasedGateway | 5 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testDeployStartAndIntermediateEventWithSameMessageInSameProcess, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testConditionalCatchAfterEventGateway.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testMessageCatchAfterEventGateway.bpmn20 |
| only-a:intermediateCatchEvent | 5 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testDeployStartAndIntermediateEventWithSameMessageInSameProcess, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testConditionalCatchAfterEventGateway.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testMessageCatchAfterEventGateway.bpmn20 |
| only-b:intermediateCatchEvent | 5 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testDeployStartAndIntermediateEventWithSameMessageInSameProcess, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testConditionalCatchAfterEventGateway.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testMessageCatchAfterEventGateway.bpmn20 |
| receiveTask.inputParameters | 5 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputListMixedValues, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputNestedListValues, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputScriptValue |
| serviceTask.outputParameters | 5 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputListMixedValues, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputListNestedValues, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputScriptValue |
| exclusiveGateway.defaultFlowId | 4 | engine/src/test/resources/org/operaton/bpm/engine/test/api/form/util/VacationRequest.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/api/form/util/VacationRequest_deprecated_forms.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testLoop.bpmn20 |
| only-a:exclusiveGateway | 4 | engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testInvoiceProcessFromBusinessProcessIncubator, engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testSetProcessDefinitionVersionWithMultipleParents, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testLoop.bpmn20 |
| userTask.loop.cardinality | 3 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedParallelUserTasks.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedSequentialUserTasks.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelUserTasksCompletionCondition.bpmn20 |
| scriptTask.loop.cardinality | 2 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelScriptTasksCompletionCondition.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialScriptTasksCompletionCondition.bpmn20 |
| subProcess.loop.cardinality | 2 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testMultipleOutgoingSequenceFlowsOnSubprocessMi.bpmn20, engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testMultipleOutgoingSequenceFlowsOnSubprocessMi.bpmn20 |
| inclusiveGateway.defaultFlowId | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testSplitMergeSplit.bpmn20 |
| only-a:userTask | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testAct901.bpmn20 |
| receiveTask.loop.cardinality | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelReceiveTasks.bpmn20 |
| userTask.outputParameters | 1 | engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/RepositoryServiceTest.testDeleteDeploymentSkipIoMappings.bpmn20 |

| Model | Deploys as written | Category | Exceptions | Rebuild deploys | Construct or step |
| --- | --- | --- | --- | --- | --- |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/api/BusinessProcessBeanTest.test.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/api/BusinessProcessBeanTest.testProcessWithoutWatestate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/api/annotation/BusinessKeyTest.testBusinessKeyInjectable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/api/annotation/CompleteTaskTest.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/api/annotation/ExecutionIdTest.testExecutionIdInjectableByName.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/api/annotation/ExecutionIdTest.testExecutionIdInjectableByQualifier.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/api/annotation/ProcessIdTest.testProcessIdInjectable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/api/annotation/StartProcessTest.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/api/annotation/TaskIdTest.testTaskIdInjectable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/bpmn/SignalEventTests.catchAlertSignalBoundaryWithReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/bpmn/SignalEventTests.throwAlertSignalWithDelegate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/context/BusinessProcessContextConversationScopeTest.testConversationalBeanStoreFlush.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/context/BusinessProcessContextTest.testChangeProcessScopedBeanProperty.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/context/BusinessProcessContextTest.testResolution.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/context/ContextScopingTest.testFallbackToRequestContext.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/context/MultiInstanceTest.testParallelMultiInstanceServiceTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/context/ThreadContextAssociationTest.testBusinessProcessScopedWithJobExecutor.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/el/BeanPropertyElTest.shouldGetBeanProperty.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/el/BeanPropertyElTest.shouldSetBeanProperty.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/el/ElTest.testDependentScoped.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/el/ElTest.testInvalidExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/el/ElTest.testSetBeanProperty.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/el/TaskListenerInvocationTest.test.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/event/EventNotificationTest.process1.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/event/EventNotificationTest.process2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/event/EventNotificationTest.testMultiInstanceEvents.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/event/EventNotificationTest.testMultiInstanceEventsAfterExternalTrigger.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-cdi/src/test/resources/org/operaton/bpm/engine/cdi/test/impl/task/CdiTaskServiceTest.testTaskAssigneeExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-dmn/engine/src/test/resources/org/operaton/bpm/dmn/engine/api/NotADmnFile | no | INVALID_INPUT | - | - | - |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorBpmnErrorThrownInScriptResourceNoAsyncAfterJobIsCreated | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorIdMissing | no | INVALID_INPUT | - | - | - |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorIdUnknown | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorInvoked | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorWithScriptInputOutputMapping | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorWithSetVariableInOutputMapping | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorWithThrownExceptionInScriptInputOutputMapping | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.connectorWithThrownExceptionInScriptResourceInputOutputMapping | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.followingExceptionIsNotHandledByConnector | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.intermediateMessageThrowEventWithConnector | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.messageEndEventWithConnector | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine-plugins/connect-plugin/src/test/resources/org/operaton/connect/plugin/ConnectProcessEnginePluginTest.sendTaskWithConnector | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine-plugins/identity-ldap/src/test/resources/org/operaton/bpm/identity/impl/ldap/ProcessDefinitionQueryWithCustomIdentityProviderTest.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/DmnBusinessRuleTaskResultMappingTest.testCustomOutputMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/DmnBusinessRuleTaskResultMappingTest.testDefaultMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/DmnBusinessRuleTaskResultMappingTest.testSingleEntry.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/DmnBusinessRuleTaskResultMappingTest.testStoreDecisionResult.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/jsonConditionProcess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/serviceTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-plugins/spin-plugin/src/test/resources/org/operaton/spin/plugin/xmlConditionProcess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine-rest/engine-rest-openapi/src/test/resources/one | no | INVALID_INPUT | - | - | - |
| engine-rest/engine-rest/src/test/resources/processes/fox-invoice_en | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine-rest/engine-rest/src/test/resources/processes/fox-invoice_en_long_id | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine-rest/engine-rest/src/test/resources/processes/fox-invoice_en_long_id_non_executable | no | INVALID_INPUT | - | - | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/application/process.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/autodeployment/autodeploy.a.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/autodeployment/autodeploy.b.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/autodeployment/autodeploy.c.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/autodeployment/customName/a/autodeploy.a.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/autodeployment/customName/b/autodeploy.a.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/components/SpringJobExecutorRollBack.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/components/SpringTimersProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/components/spring-component-waiter.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/components/waiter.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/configuration/JavaBasedProcessEngineConfigTest.delegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/configuration/JavaBasedProcessEngineConfigTest.delegateExpressionWithProcessServices.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/configuration/JavaBasedProcessEngineConfigTest.expression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/expression/SpringLimitedExpressionsTest.limitedBeansExposed.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/expression/callactivity/CallActivityBasedOnSpringBeansExpressionTest.testCallActivityByExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/expression/callactivity/simpleSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/junit5/SpringJunit5Test.simpleProcessTest.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/servicetask/BoundaryErrorEventSpringTest.catchErrorThrownByJavaDelegateOnServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/servicetask/ServiceTaskSpringDelegationTest.delegateClass.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/servicetask/ServiceTaskSpringDelegationTest.delegateClassNotABean.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/servicetask/ServiceTaskSpringDelegationTest.delegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/servicetask/ServiceTaskSpringDelegationTest.executionAndTaskListenerDelegationExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/servicetask/ServiceTaskSpringDelegationTest.methodExpressionOnSpringBean.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/taskListener/TaskListenerSpringTest.taskListenerDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/taskassignment/CustomTaskAssignmentTest.setAssigneeThroughSpringService.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/taskassignment/CustomTaskAssignmentTest.setCandidateGroupsThroughSpringService.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/taskassignment/CustomTaskAssignmentTest.setCandidateUsersThroughSpringService.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/transaction/SpringInnerTransactionRollbackTest.shouldRollbackProcessData-inner.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/transaction/SpringInnerTransactionRollbackTest.shouldRollbackProcessData-outer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/transaction/SpringTransactionIntegrationTest.basicOperatonSpringIntegration.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/transaction/SpringTransactionIntegrationTest.failingTransactionListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/transaction/SpringTransactionIntegrationTest.rollbackTransactionOnOperatonException.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/transaction/SpringTransactionIntegrationTest.testErrorPropagationOnExceptionInTransaction.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/transaction/SpringTransactionIntegrationTest.throwExceptionProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/transaction/SpringTransactionIntegrationTest.transactionRollbackInServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine-spring/src/test/resources/org/operaton/bpm/engine/spring/test/transaction/SpringTransactionIntegrationTest.transactionRollbackInServiceTaskWithCustomRetryCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/el/ProcessApplicationElResolverTest.calledProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/el/ProcessApplicationElResolverTest.callingProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/el/ProcessApplicationElResolverTest.callingProcessConditionalFlow.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/embedded/StartToEndTest.testStartToEnd.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/event/ProcessApplicationEventListenerTest.testExecutionListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/event/ProcessApplicationEventListenerTest.testExecutionListenerWithErrorBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/event/ProcessApplicationEventListenerTest.testExecutionListenerWithMultiInstanceBody.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/event/ProcessApplicationEventListenerTest.testExecutionListenerWithSignalBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/event/ProcessApplicationEventListenerTest.testExecutionListenerWithTimerBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/event/ProcessApplicationEventListenerTest.testIntermediateSignalEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/event/ProcessApplicationEventListenerTest.testIntermediateTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/application/impl/event/ProcessApplicationEventListenerTest.testTaskListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/container/impl/jmx/deployment/process/VfsProcessScannerTest.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/container/impl/jmx/deployment/script/VfsProcessScannerTest.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/container/impl/jmx/deployment/util/ClassPathScannerTest.testScanClassPathWithAdditionalResourceSuffixes/testDeployProcessArchive.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/container/impl/jmx/deployment/util/ClassPathScannerTest.testScanClassPathWithFiles/testDeployProcessArchive.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/container/impl/jmx/deployment/util/ClassPathScannerTest.testScanClassPathWithFilesRecursive/directory/subdirectory/testDeployProcessArchive.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/container/impl/jmx/deployment/util/ClassPathScannerTest.testScanClassPathWithFilesRecursiveTwoDirectories/directory/subdirectory/testDeployProcessArchive.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/container/impl/jmx/deployment/util/ClassPathScannerTest.testScanClassPathWithFilesRecursiveTwoDirectories/directory2/subdirectory/testDeployProcessArchive.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testCustomActivityBehaviorExecutesCommandAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testCustomActivityBehaviorExecutesCommandAfterUserCompletesTaskAsDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testCustomActivityBehaviorExecutesQueryAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testCustomActivityBehaviorExecutesQueryAfterUserCompletesTaskAsDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testCustomFormFieldValidator.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testCustomFormFieldValidatorAsDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testCustomStartFormHandlerExecutesQuery.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testCustomTaskFormHandlerExecutesQuery.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testExecutionListenerExecutesCommandAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testExecutionListenerExecutesCommandAfterUserCompletesTaskAsDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testExecutionListenerExecutesCommandAfterUserCompletesTaskAsExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testExecutionListenerExecutesQueryAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testExecutionListenerExecutesQueryAfterUserCompletesTaskAsDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testExecutionListenerExecutesQueryAfterUserCompletesTaskAsExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testJavaDelegateExecutesCommandAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testJavaDelegateExecutesCommandAfterUserCompletesTaskAsDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testJavaDelegateExecutesCommandAfterUserCompletesTaskAsExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testJavaDelegateExecutesQueryAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testJavaDelegateExecutesQueryAfterUserCompletesTaskAsDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testJavaDelegateExecutesQueryAfterUserCompletesTaskAsExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptConditionExecutesCommandAfterUserCompletesTask.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedConditionExpressionError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptConditionExecutesQueryAfterUserCompletesTask.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedConditionExpressionError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptExecutionListenerExecutesCommandAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptExecutionListenerExecutesQueryAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptIoMappingExecutesCommandAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptIoMappingExecutesQueryAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptTaskExecutesCommandAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptTaskExecutesQueryAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptTaskListenerExecutesCommandAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testScriptTaskListenerExecutesQueryAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testSignallableActivityBehaviorAsClass.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testSignallableActivityBehaviorAsDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testTaskAssigneeExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testTaskListenerExecutesCommandAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testTaskListenerExecutesCommandAfterUserCompletesTaskAsDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testTaskListenerExecutesCommandAfterUserCompletesTaskAsExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testTaskListenerExecutesQueryAfterUserCompletesTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testTaskListenerExecutesQueryAfterUserCompletesTaskAsDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testTaskListenerExecutesQueryAfterUserCompletesTaskAsExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/DelegationAuthorizationTest.testTaskListenerOnCreateAssignsTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/TaskAuthorizationTest.testAssignSameAssigneeAndOwnerToProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/TaskAuthorizationTest.testAssignSameGroupToProcessTwice.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/TaskAuthorizationTest.testAssignSameUserToProcessTwice.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/TaskAuthorizationTest.testSetGenericResourceIdAssignee.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/anotherOneIncidentProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/candidateGroupsProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/candidateUsersProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/formKeyProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/messageBoundaryEventProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/messageStartEventProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/oneIncidentProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/renderedFormProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/signalBoundaryEventProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/signalStartEventProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/throwAlertSignalEventProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/throwWarningSignalEventProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/timerBoundaryEventProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/authorization/timerStartEventProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/cfg/IdGeneratorDataSourceTest.testIdGeneratorDataSource.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/cfg/oneJobProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/context/DelegateExecutionContextTest.shouldCreateEventSubscription_ProcessInstanceModification_EventSubprocess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/context/DelegateExecutionContextTest.shouldCreateEventSubscription_ProcessIstantiation_EventSubprocess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.externalTaskWithNestedErrorEventDefinition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.externalTaskWithNestedErrorEventDefinitionEmptyExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedErrorMappingError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.externalTaskWithNestedErrorEventDefinitionExpressionIncludesErrorMessage.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.externalTaskWithNestedErrorEventDefinitionExpressionIncludesNullErrorMessage.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.externalTaskWithNestedErrorEventDefinitionTrueAndOutputMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.externalTaskWithNestedErrorEventDefinitionVariableExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.externalTaskWithTwoNestedErrorEventDefinitionExpressions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.shouldThrowProcessEngineExceptionWhenOtherResourceIsNotFound.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testCancelExternalTaskWithBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testExternalTaskExecutionTreeCompaction.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testExternalTaskExecutionTreeExpansion.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testFetchAndLockByProcessDefinitionVersionTag.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testFetchAndLockWithExtensionProperties.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testFetchAndLockWithoutExtensionProperties.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testFetchMultipleTopics.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testFetchMultipleTopicsWithVariables.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testFetchTopicSelection.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testFetchVariables.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testHandleBpmnErrorPassMessageEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskServiceTest.testVariableValueTopicQuery.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskSupportTest.businessRuleTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskSupportTest.messageEndEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskSupportTest.messageIntermediateEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskSupportTest.sendTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskVariablesTest.testExternalTaskVariablesLocal.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskWithIdTest | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/ExternalTaskWithoutIdTest | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/externalTaskInvalidPriority.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/externalTaskPriorityExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/externalTaskPriorityExpressionProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/externalTaskPriorityProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/oneExternalTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/parallelExternalTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/twoExternalTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/externaltask/twoExternalTaskWithPriorityProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/DeployedCamundaFormsProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/DeployedFormsProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/DeployedOperatonFormSingleTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/DeployedOperatonFormsProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/EmbeddedDeployedFormsProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormDataTest.testDoubleQuotesAreEscapedInGeneratedTaskForms.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormDataTest.testFormFieldSubmit.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormDataTest.testGetFormFieldBasicProperties.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormDataTest.testGetFormFieldBuiltInTypes.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormDataTest.testGetFormFieldProperties.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormDataTest.testGetFormFieldValidationConstraints.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormDataTest.testMissingFormVariables | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormDataTest.testSubmitFormDataWithEmptyDate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormPropertyDefaultValueTest.testDefaultValue.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormPropertyDefaultValueTest.testStartFormDefaultValue.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.shouldSubmitStartFormUsingFormKeyAndOperatonFormDefinition | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.shouldSubmitStartFormUsingFormRefAndOperatonFormDefinition | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.shouldSubmitTaskFormUsingFormKeyAndOperatonFormDefinition | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.shouldSubmitTaskFormUsingFormRefAndOperatonFormDefinition | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.startFormFields.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.startFormFieldsUnknownType.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.taskFormFields.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testBusinessKey.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testDeployStartFormWithoutFieldTypes.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testDeployTaskFormWithoutFieldTypes.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testFormPropertyDetails.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testFormPropertyHandling.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testFormPropertyHandlingDeprecated.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testGetDeployedStartFormWithWrongKeyFormat.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testGetDeployedTaskFormWithWrongKeyFormat.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testGetStartFormWithoutLabels.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testGetTaskFormKeyWithExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testGetTaskFormWithoutLabels.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testInvalidFormKeyReference.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testSubmitStartFormDataWithBusinessKey.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testSubmitStartFormWithBusinessKey.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testSubmitStartFormWithFormFieldMarkedAsBusinessKey.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testSubmitStartFormWithoutProperties.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testSubmitTaskFormContainingReadonlyVariable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormServiceTest.testTaskFormUnavailable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/FormsProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/HtmlFormEngineTest.testBusinessKey.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/HtmlFormEngineTest.testLegacyFormPropertySupport.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/HtmlFormEngineTest.testLegacyFormPropertySupportReadOnly.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/HtmlFormEngineTest.testLegacyFormPropertySupportRequired.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/HtmlFormEngineTest.testRenderDateField.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/HtmlFormEngineTest.testRenderDateFieldWithPattern.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/HtmlFormEngineTest.testRenderEmptyStartForm.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/HtmlFormEngineTest.testRenderEnumField.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/HtmlFormEngineTest.testRenderStartForm.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/HtmlFormEngineTest.testRenderTaskForm.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/RetrieveOperatonFormRefTest.shouldRetrieveTaskFormBindingLatestWithKeyExpression | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/RetrieveOperatonFormRefTest.shouldRetrieveTaskFormBindingVersionWithExpression | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/RetrieveOperatonFormRefTest.startFormBindingDeployment | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/RetrieveOperatonFormRefTest.startFormBindingLatest | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/RetrieveOperatonFormRefTest.startFormBindingVersion1 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/RetrieveOperatonFormRefTest.startFormBindingVersion2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/RetrieveOperatonFormRefTest.taskFormBindingDeployment | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/RetrieveOperatonFormRefTest.taskFormBindingLatest | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/RetrieveOperatonFormRefTest.taskFormBindingVersion1 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/RetrieveOperatonFormRefTest.taskFormBindingVersion2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/TransientVariableTest.startFormFieldsWithTransientFlags.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/TransientVariableTest.taskFormFieldsWithTransientFlags.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/util/VacationRequest.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/form/util/VacationRequest_deprecated_forms.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/history/checkCreditProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/history/multiprocess/rootProcess | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/history/multiprocess/secondLevelProcess | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/history/multiprocess/thirdLevelProcess | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/history/orderProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/history/testInstancesWithJobsRetrying.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/IncidentTest.shouldSetActivityIdProperty.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/IncidentTest.shouldUpdateIncidentAfterCompaction | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/IncidentTest.testShouldCreateIncidentOnFailedStartTimerEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/IncidentTest.testShouldCreateOneIncident | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/IncidentTest.testShouldCreateOneIncidentForNestedExecution | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/IncidentTest.testShouldCreateRecursiveIncidents | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/IncidentTest.testShouldCreateRecursiveIncidentsForNestedCallActivity | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/IncidentTest.testShouldDeleteIncidentAfterJobWasSuccessfully | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/JobDefinitionQueryTest.testBase | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/JobQueryTest.testTimeCycleQueryByProcessDefinitionId.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/ManagementServiceTest.testGetJobExceptionStacktrace.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/ProcessDefinitionStatisticsQueryTest.testProcessDefinitionStatisticsProperties.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testActivityStatisticsQueryWithIntermediateTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testAsyncInterruptingEventSubProcessStatisticsQuery.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testCallActivityStatisticsQuery.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testCallActivityWithIncidentsWithoutFailedJobs.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testFailedTimerStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testMultiInstanceStatisticsQuery.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testNonInterruptingBoundaryEventStatisticsQuery.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testParallelGatewayStatisticsQuery.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testStatisticsQuery.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testStatisticsQueryWithFailedJobs.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/StatisticsTest.testSubprocessStatisticsQuery.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/SuspensionTest.testBase | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/asyncTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/jobPrioExpressionProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/jobPrioProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/metrics/JobExecutorMetricsTest.testJobExecutionMetricExclusiveFollowUp.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/metrics/TaskMetricsTest.shouldCreateTaskMetricWithAssignmentByHumanPerformer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/metrics/asyncServiceTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mgmt/timerOnTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mock/MocksTest.testMockAvailabilityInExpressionLanguage.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/mock/MocksTest.testMockAvailabilityInScriptTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/multitenancy/compensationBoundaryEvent | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/multitenancy/taskListener | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/multitenancy/testProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/oneAsyncTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/oneMessageBoundaryEventProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/oneSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/oneTaskProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/oneTaskProcessWithIoMappings.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/ProcessDefinitionCandidateTest.testCandidateStarterGroup.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/ProcessDefinitionCandidateTest.testCandidateStarterGroups.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/ProcessDefinitionCandidateTest.testCandidateStarterUser.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/ProcessDefinitionCandidateTest.testCandidateStarterUsers.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/ProcessDefinitionSuspensionTest.testJobIsExecutedOnProcessDefinitionSuspend.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/ProcessDefinitionSuspensionTest.testSuspendStartTimerOnProcessDefinitionSuspension.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/ProcessDefinitionSuspensionTest.testWithOneAsyncServiceTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/RepositoryServiceTest.testDeleteDeploymentSkipIoMappings.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/RepositoryServiceTest.testDeleteProcessInstanceSkipCustomListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/RepositoryServiceTest.testDeleteProcessInstanceSkipCustomTaskListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/RepositoryServiceTest.testDeployRevisedProcessAfterDeleteOnOtherProcessEngine.v1.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/RepositoryServiceTest.testDeployRevisedProcessAfterDeleteOnOtherProcessEngine.v2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/VersionTagTest.testParsingVersionTag.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/call-activities-with-references | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/call_activities_with_tenants | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testInvoiceProcessFromBusinessProcessIncubator | yes | DIVERGENT | - | no | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testInvoiceProcessOperatonFoxDesigner.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testInvoiceProcessSignavio | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testProcessFromActivitiDesigner.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testProcessFromAdonis | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testProcessFromIboPrometheus | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testProcessFromOperatonFoxDesigner | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testProcessFromYaoqiang | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testProcessWithTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testSequenceFlowOutOfBounds | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testStartAndEndEventWithNegativeCoordinates | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testStartEventWithNegativeCoordinates | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/diagram/testXxeParsingIsDisabled.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/dynamic-call-activities | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/failingProcessCreateOneIncident.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/first-process.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/nested-call-activities | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/processOne.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/processTwo.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/processWithConditionalStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/processWithNewBookingMessage.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/processWithNewInvoiceMessage.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/processWithStartSignalEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/second-process.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/version1.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/version1_nochange.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/version2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/repository/version3.bpmn20 | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/EventSubscriptionQueryTest.testMultipleEventSubscriptions.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/EventSubscriptionQueryTest.testQueryByExecutionId.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ExecutionQueryTest.testQueryBySignalSubscriptionName.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ExecutionQueryTest.testQueryBySignalSubscriptionNameBoundary.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/IncidentQueryTest.testQueryByCauseIncidentId | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/IncidentQueryTest.testQueryByRootCauseIncidentId | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/OneTaskProcessWithCandidateGroups.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/OneTaskProcessWithCandidateStarterGroups.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/OneTaskProcessWithCandidateStarterUsers.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/OneTaskProcessWithCandidateUser.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/OneTaskProcessWithMultipleCandidateUser.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/OneTaskProcessWithTaskAssignee.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationAsyncTest.testCancelAsyncAfterTransitionInstanceInvokesParentListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationAsyncTest.testStartAfterAsync.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationEventSubProcessTest.testCancelAndRestart.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationEventSubProcessTest.testTimerJobPreservationOnCancellationAndStart.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationMultiInstanceTest.nestedParallelTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationMultiInstanceTest.parallelSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationMultiInstanceTest.parallelSubprocessCompletionCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationMultiInstanceTest.parallelTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationMultiInstanceTest.parallelTasksCompletionCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationMultiInstanceTest.sequentialSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationMultiInstanceTest.sequentialTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.asyncAfterFailingTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.asyncAfterOneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.asyncBeforeFailingTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.asyncBeforeOneScopeTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.asyncBeforeOneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.cancelEnd.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.doubleNestedSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.exclusiveGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.exclusiveGatewayAsyncTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.failingOutputMappingProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.failingSubprocessWithAsyncBeforeTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.intermediateTimerCatch.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.interruptingBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.interruptingBoundaryEventInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.interruptingBoundaryEventOnSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.interruptingBoundaryEventWithParallelGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.interruptingBoundaryEventWithParallelGatewayInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.interruptingEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.interruptingEventSubProcessInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.ioMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.ioMappingOnSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.ioMappingOnSubProcessNested.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.listenerProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.listenersOnSubProcessNested.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.loop | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.messageStart.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nestedParallelAsyncAfterEndEventProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nestedParallelAsyncAfterOneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nestedParallelAsyncBeforeConcurrentScopeTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nestedParallelAsyncBeforeOneScopeTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nestedParallelAsyncBeforeOneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nestedParallelAsyncBeforeOneTaskProcessIoAndListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nestedParallelGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nestedParallelGatewayScopeTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nestedParallelOneScopeTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nestedParallelOneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nonInterruptingBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nonInterruptingBoundaryEventInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nonInterruptingBoundaryEventOnSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nonInterruptingBoundaryEventWithParallelGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nonInterruptingBoundaryEventWithParallelGatewayInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nonInterruptingEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.nonInterruptingEventSubProcessInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.oneScopeTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.parallelGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.parallelGatewayScopeTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.subprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.subprocessBoundaryEvents.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.subprocessListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.subprocessWithAsyncBeforeTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.syncAfterOneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.taskListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.terminateEnd.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.testCancelCallActivityChildProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.testCancelCallActivityParentProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.testCompensationCreation.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.testCompensationRemovalOnCancellation.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.testNoCompensationCreatedOnCancellation.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.testTransactionWithCompensation.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.timerStart.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceModificationTest.transitionListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceSuspensionTest.callMISimpleProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceSuspensionTest.callSimpleProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceSuspensionTest.testChildExecutionsSuspendedAfterProcessInstanceSuspend.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceSuspensionTest.testJobNotExecutedAfterProcessInstanceSuspend.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceSuspensionTest.testJobSuspensionStateUpdate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceSuspensionTest.testMessageEventReceiveFailAfterSuspend.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstanceSuspensionTest.testSignalEventReceivedAfterProcessInstanceSuspended.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstantiationAtActivitiesTest.ioMappings.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstantiationAtActivitiesTest.listeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstantiationAtActivitiesTest.synchronous.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstantiationAtActivitiesTest.testInitiatorVariable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstantiationWithVariablesInReturn.setVariableInDelegate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstantiationWithVariablesInReturn.setVariableInDelegateWithWaitState.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/ProcessInstantiationWithVariablesInReturn.simpleProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.catchAlertMessage.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.catchAlertSignal.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.catchPanicMessage.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.catchPanicSignal.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceForConcurrentSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceTreeForAsyncAfterEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceTreeForAsyncAfterTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceTreeForAsyncBeforeStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceTreeForAsyncBeforeTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceTreeForConcurrentAsyncAfterTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceTreeForConcurrentAsyncBeforeTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceTreeForManualTask.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceTreeForNestedAsyncAfterEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceTreeForNestedAsyncAfterTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceTreeForNestedAsyncBeforeStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testActivityInstanceTreeForNestedAsyncBeforeTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testBasicVariableOperations.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testCascadingDeleteSubprocessInstanceSkipIoMappings.Called.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testCascadingDeleteSubprocessInstanceSkipIoMappings.Calling.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testChangeSerializableInsideEngine.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testDeleteProcessInstanceSkipCustomListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testDeleteProcessInstanceSkipCustomListenersScope.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testDeleteProcessInstanceSkipCustomTaskListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testDeleteProcessInstanceWithActiveCompensation.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testDeleteProcessInstanceWithListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testDeleteProcessInstanceWithVariableOnScopeAndConcurrentExecution.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testFindActiveActivityIdProcessWithErrorEventAndSubProcess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testGetActivityInstancesForActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testGetTransitionInstancesForActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testGetVariableInstancesFromVariableScope.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testRollback.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testSetUpdateAndDeleteComplexVariable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testSetVariableInScope.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testSignalInactiveExecution.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testSignalWithProcessVariables.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testTransitionInstanceActivityNamePropertyAfterStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testTransitionInstanceActivityNamePropertyAfterTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testTransitionInstanceActivityNamePropertyBeforeStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testTransitionInstanceActivityNamePropertyBeforeTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testUpdateVariableInProcessWithoutWaitstate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/RuntimeServiceTest.testVariableScope.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/SerializedVariablesTest.testSetSerializedValueFromDelegate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/SetBusinessKeyTest.testNewKeyInTimeoutTaskListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/VariableInstanceQueryTest.taskInEmbeddedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/VariableInstanceQueryTest.testParallelGatewayVariables.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/VariableInstanceQueryTest.testParallelMultiInstanceSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/VariableInstanceQueryTest.testSequentialMultiInstanceSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/VariableInstanceQueryTest.testSimpleSubProcessVariables.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/VariableInstanceQueryTest.testSubProcessVariables.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/VariableInstanceQueryTest.testSubProcessVariablesWithParallelGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/VariableInstanceQueryTest.testSubProcessWithVariables | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/concurrentExecution.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/concurrentExecutionVariable.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/concurrentExecutionVariableWithSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/failingProcessAfterUserTaskCreateOneIncident.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/failingProcessCreateOneIncident.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/failingSubProcessCreateOneIncident.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationTest.sendMessageProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationTest.testCatchingMessageEventCorrelation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationTest.testCorrelateAllWithoutMessage.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationTest.testMatchingStartEventAndExecution.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationTest.testMessageStartEventCorrelation.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationTest.testMultipleMessageStartEventsCorrelation.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationTest.waitForMessageProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationUserOperationLogTest.intermediateMessageEvent | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/message/MessageCorrelationUserOperationLogTest.messageStartEvent | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/messageStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/messageStartEvent_version2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.changedTimeoutTaskListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.changedTimeoutTaskListenerAndTask.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.changedTimeoutTaskListenerWithBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.noTimeoutTaskListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.noTimeoutTaskListenerWithBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.oneTimeoutTaskListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.oneTimeoutTaskListenerDifferentTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.oneTimeoutTaskListenerWithBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.twoChangedTimeoutTaskListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.twoChangedTimeoutTaskListenersAndTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.twoTimeoutTaskListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/MigrationUserTaskTest.twoTimeoutTaskListenersPastDate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.oneJobProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testAttachedTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testSetProcessDefinitionVersion.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testSetProcessDefinitionVersionActivityMissing.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testSetProcessDefinitionVersionWithMultipleParents | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testSetProcessDefinitionVersionWithServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testSetProcessDefinitionVersionWithServiceTaskV2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testSetProcessDefinitionVersionWithTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.testSetProcessDefinitionVersionWithTaskV2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.twoJobsProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/SetProcessDefinitionVersionCmdTest.withCallActivity.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/calledProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/calledProcess_v2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/callingProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/migration/callingProcess_v2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/nestedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/oneFailingServiceProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/oneMessageCatchProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/oneTaskProcessWithStartForm.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/otherOneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/rollbackAfterSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/subProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/superProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/superProcessWithCallActivityInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/superProcessWithCaseCallActivity.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/superProcessWithCaseCallActivityInsideSubProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/superProcessWithMultipleNestedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/superProcessWithNestedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/trivial.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/runtime/twoBoundaryEventSubscriptions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/DelegateTaskTest.testGetCandidates.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/IdentityLinksProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/SubTaskDataTest.testSubTaskData.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/TaskQueryTest.shouldContainOperatonFormRefIfInitialized | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/TaskQueryTest.testInitializeFormKeysOperatonFormRef | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/TaskQueryTest.testLocalExecutionVariable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/TaskQueryTest.testProcessDefinition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/TaskQueryTest.testProcessVariableValueEquals.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/TaskQueryTest.testQueryByCaseInstanceIdHierarchy.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/TaskQueryTest.testQueryByVariableInParallelBranch.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/TaskQueryTest.testTaskVariableValueEquals.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/TaskServiceTest.handleUserTaskEscalation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/TaskServiceTest.testCompleteTaskWithVariablesInReturn.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/TaskVariablesTest.testTaskExecutionVariables.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/oneTaskWithFormKeyProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/task/taskDefinitionProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/threeTasksProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/twoParallelTasksProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/twoTasksProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/ExecutionVariablesTest.testForkWithThreeBranchesAndJoinOfTwoBranchesInclusiveGateway.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/ExecutionVariablesTest.testForkWithThreeBranchesAndJoinOfTwoBranchesParallelGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/ExecutionVariablesTest.testTreeCompactionForkParallelGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/ExecutionVariablesTest.testTreeCompactionNestedForkParallelGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/ExecutionVariablesTest.testTreeCompactionWithLocalVariableOnConcurrentExecution.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/ImplicitVariableUpdateTest.parallel.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/ImplicitVariableUpdateTest.sequence.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/JavaSerializationTest.testJavaObjectDeserializedInFirstCommand.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/JavaSerializationTest.testJavaObjectNotDeserializedIfNotRequested.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/scope/TargetVariableScopeTest.testExecutionWithDelegateProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/scope/TargetVariableScopeTest.testExecutionWithScriptTargetScope | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/scope/TargetVariableScopeTest.testExecutionWithoutProperTargetScope | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/api/variables/scope/doer | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/StartToEndTest.testStartToEnd.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterAndBeforeExclusiveGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterAndBeforeInclusiveGateway.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterAndBeforeIntermediateCatchEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterAndBeforeIntermediateThrowEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterAndBeforeManualTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterAndBeforeServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterExclusiveGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterInNestedWithoutTransition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterInclusiveGateway.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterIntermediateCatchEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterIntermediateThrowEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterManualTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterMultiInstanceUserTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterOnParallelGatewayFork.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterOnParallelGatewayJoin.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterParallelMultiInstanceWithServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterServiceTaskMultipleTransitions.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterServiceTaskMultipleTransitionsConcurrent.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterServiceWrappedInParallelMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterServiceWrappedInSequentialMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterWithExecutionListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncAfterWithoutTransition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testAsyncBeforeBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncAfterTest.testTransitionIdRequired.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncCallActivityTest.asyncEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncCallActivityTest.asyncStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncCallActivityTest.testCallSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncEmailTaskTest.testSimpleTextMail.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncEmailTaskTest.testSimpleTextMailSendTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncEndEventTest.testAsyncEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncEndEventTest.testAsyncEndEventListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncEndEventTest.testCallActivity-sub.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncEndEventTest.testCallActivity-super.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncEndEventTest.testMultipleAsyncEndEvents.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncStartEventTest.shouldRunAfterMessageStartInEventSubprocess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncStartEventTest.testAsyncStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncStartEventTest.testAsyncStartEventListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncStartEventTest.testAsyncSubProcessStartEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncStartEventTest.testCallActivity-sub.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncStartEventTest.testCallActivity-super.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncStartEventTest.testMultipleAsyncStartEvents.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncBeforeAndAfterOfServiceWrappedInParallelMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncBeforeAndAfterParallelMultiInstanceWithAsyncBeforeAndAfterServiceWrappedInMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncBeforeSequentialMultiInstanceWithAsyncAfterServiceWrappedInMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncEventGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncExclusiveGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncInclusiveGateway.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncIntermediateCatchEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncIntermediateThrowEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncManualTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncParallelMultiInstanceWithServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncScript.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncSequentialMultiInstanceWithServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncServiceConcurrent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncServiceListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncServiceNoListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncServiceSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncServiceSubProcessTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncServiceWrappedInParallelMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncServiceWrappedInSequentialMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testAsyncUserTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testDeleteInScopeShouldNotInvokeListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testDeleteInScopeShouldNotInvokeOutputMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testDeleteShouldNotInvokeListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testDeleteShouldNotInvokeOutputMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testDeployAndRemoveAsyncActivity.v1.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testDeployAndRemoveAsyncActivity.v2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testFailingAsyncServiceTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/AsyncTaskTest.testLongProcessDefinitionKey.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.failingSignalStart.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testBrokenFoxJobRetryValue.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedBoundaryTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedBusinessRuleTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedCallActivity.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedIntermediateCatchingTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedIntermediateThrowingSignalEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedScriptTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedSendTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedSignalEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedStartTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedTransaction.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailedUserTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailingMultiInstanceBody.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testFailingMultiInstanceInnerActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/FoxJobRetryCmdTest.testRetryOnTimerStartEventInEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/processGatewayAndTwoEndEventsPlusTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/async/processWithGatewayAndTwoEndEvents.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/authorization/StartAuthorizationTest.testAddAndRemoveIdentityLinks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/authorization/StartAuthorizationTest.testIdentityLinks.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/authorization/StartAuthorizationTest.testPotentialStarter.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/authorization/StartAuthorizationTest.testPotentialStarterNoDefinition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/authorization/StartAuthorizationTest.testProcessDefinitionList.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/behavior/BpmnBehaviorLoggerTest.UnhandledBpmnError.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testCallParallelSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testCallSequentialSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testCallSimpleSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testCallSimpleSubProcessFromSameDeployment.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testCallSimpleSubProcessLatest.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testCallSimpleSubProcessWithExpressions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testCallSimpleSubProcessWithHashExpressions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testCallSimpleSubProcessWithVersion.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testDoubleNestedCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testInterruptingEventSubProcessEventSubscriptions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testLiteralSourceExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testNestedCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessAllDataInputOutput.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessAllDataInputOutputTypedApi.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessAllDataInputOutputWithAdditionalInputMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessBusinessKeyInput.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessDataInputOutput.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessDataInputOutputAsExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessDataOutputOnError | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessDataOutputOnThrownError | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessEndsSuperProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessLimitedDataInputOutputTypedApi.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessLocalInputAllVariables.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessLocalInputSingleVariable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessLocalInputSingleVariableExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessLocalOutputAllVariables.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testSubProcessLocalOutputSingleVariable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testTimerOnCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testTwoSubProcesses.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testTwoSubProcessesDataOutputOnError | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testTwoSubProcessesLimitedDataOutputOnError | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivity.testTwoSubProcessesWithDelegateVariableMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityAdvancedTest.testCallProcessByVersionAsDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityAdvancedTest.testCallProcessByVersionAsExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityDelegateMappingTest.testCallFailingSubProcessWithDelegatedVariableMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityDelegateMappingTest.testCallSimpleSubProcessDelegateVarMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityDelegateMappingTest.testCallSimpleSubProcessDelegateVarMappingExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityDelegateMappingTest.testCallSimpleSubProcessDelegateVarMappingExpressionNotFound.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityDelegateMappingTest.testCallSimpleSubProcessDelegateVarMappingExpressionThrowException.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityDelegateMappingTest.testCallSimpleSubProcessDelegateVarMappingNotFound.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityDelegateMappingTest.testCallSimpleSubProcessDelegateVarMappingThrowBpmnError.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityDelegateMappingTest.testCallSimpleSubProcessDelegateVarMappingThrowBpmnErrorOutput.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityDelegateMappingTest.testCallSimpleSubProcessDelegateVarMappingThrowException.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityDelegateMappingTest.testCallSimpleSubProcessDelegateVarMappingThrowExceptionOutput.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CallActivityDelegateMappingTest.testCallSubProcessWithDelegatedVariableMappingAndAsyncServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivity.testSubProcessLocalInputAllVariables.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivity.testSubProcessLocalInputSingleVariable.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivity.testSubProcessLocalInputSingleVariableExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivity.testSubProcessLocalOutputAllVariables.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivity.testSubProcessLocalOutputSingleVariable.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseAsConstant.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseAsExpressionStartsWithDollar.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseAsExpressionStartsWithHash.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseByDeployment.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseByVersion.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseByVersionAsExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallCaseWithCompositeExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCallLatestCase.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCompleteCase.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testCompletionOfCaseWithTwoTasks.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputAll.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputBusinessKey.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputDifferentBusinessKey.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputSource.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputSourceAsCompositeExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputSourceDifferentTarget.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testInputSourceExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testOutputAll.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testOutputSource.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testOutputSourceAsCompositeExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testOutputSourceDifferentTarget.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testOutputSourceExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/CaseCallActivityTest.testVariablesRoundtrip.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/checkCreditProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/concurrentSubProcessParentVariableAccess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/dataSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/failingSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/interruptingEventSubProcessEventSubscriptions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/orderProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/simpleParallelSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/simpleSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/simpleSubProcess2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/simpleSubProcessParentVariableAccess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/simpleSubProcessWithAsyncService.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/subProcessCallErrorSubProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/subProcessCallErrorSubProcessWithLimitedOutMapping | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/subProcessWithError | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/subProcessWithThrownError | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/subProcessWithVersionTag.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/callactivity/subProcessWithVersionTag2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/deployment/BpmnDeploymentTest.testGetBpmnXmlFileThroughService.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/deployment/BpmnDeploymentTest.testGetBpmnXmlFileThroughService2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/deployment/BpmnDeploymentTest.testInvalidExpression.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/deployment/BpmnDeploymentTest.testMultipleDiagramResourcesProvided.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/deployment/BpmnDeploymentTest.testProcessDefinitionDescription.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/deployment/BpmnDeploymentTest.testProcessDiagramCreation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/deployment/BpmnDeploymentTest.testProcessDiagramResource.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/deployment/processWithLongId.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/el/ExpressionManagerTest.shouldResolveMethodExpressionTwoParametersSameType.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/el/ExpressionManagerTest.testAuthenticatedUserIdAvailable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/el/ExpressionManagerTest.testExecutionAvailable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/el/ExpressionManagerTest.testMethodExpressions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/el/ExpressionManagerTest.testResolvesVariablesFromDifferentScopes.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/el/ExpressionManagerTest.testSetVariableByExpressionFromListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/IntermediateNoneEventTest.testIntermediateNoneTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventHistoryTest.testBoundaryCompensationHandlerHistory.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventHistoryTest.testDefaultCompensationHandlerHistory.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.activityWithCompensationEndEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.compensationMiActivity.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.compensationMiSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testActivityInstanceTreeForMiSubProcessDefaultHandler.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testActivityInstanceTreeWithoutEventScope.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCallActivityCompensationHandler.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateActivityInConcurrentSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateActivityInSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateActivityRef.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateActivityRefMiActivity.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateActivityRefMiSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateConcurrentMiActivity.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateConcurrentMiSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateMiSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateMiSubprocessVariableSnapshotOfElementVariable.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateMiSubprocessVariableSnapshots.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateMiSubprocessWithCompensationEventSubProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateMiSubprocessWithCompensationEventSubprocessVariableSnapshots.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateParallelMiSubprocessWithCompensationEventSubProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateParallelSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateParallelSubprocessCompHandlerWaitstate.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateScope.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateSubprocessInsideSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensateSubprocessWithBoundaryEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationEndEventWithActivityRef.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationEndEventWithScope.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationEventSubProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationEventSubProcessWithActivityRef.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationEventSubprocessConsumeCompensationEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationEventSubprocessReThrowCompensationEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationEventSubprocessWithoutBoundaryEvents.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationInEventSubProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationInEventSubProcessActivityRef.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationTriggeredByEventSubProcessActivityRef.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testCompensationTriggeredByEventSubProcessInSubProcessActivityRef.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testConcurrentExecutionsAndPendingCompensation.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testConcurrentScopeCompensation.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testExecutionListeners.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testLocalVariablesInEndExecutionListener | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testReceiveTaskCompensationHandler.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testSubprocessCompensationHandler.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensateEventTest.testSubprocessCompensationHandlerWithEventSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.activityRefOnBoundaryCompensationEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.activityRefOnCompensationEventSubProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.compensationEventSubProcessesAtProcessLevel.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.compensationEventSubprocessAndBoundaryEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.illegalCompensateActivityRefNestedScope.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.illegalCompensateActivityRefParentScope.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.invalidActivityRefFails.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.invalidIncomingSequenceflow.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.invalidOutgoingSequenceflow.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.multipleCompensationCatchEventsCompensationAttributeMissingFails.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.multipleCompensationCatchEventsFails.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.multipleCompensationEventSubProcesses.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.waitForCompletionOnBoundaryCompensationEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationEventParseInvalidProcessTest.waitForCompletionOnCompensationEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/CompensationHandler.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/compensation_reference-after | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/compensate/compensation_reference-before | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testCleanUpConditionalEventSubscriptions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testFalseCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testNonInterruptingSubProcessVariableCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testNonInterruptingTrueCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testNonInterruptingVariableCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testParallelVariableCondition.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testSubProcessVariableCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testTrueCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testTrueConditionWithExecutionListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/BoundaryConditionalEventTest.testVariableCondition.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedConditionExpressionError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/ConditionalStartEventTest.testMultipleCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/ConditionalStartEventTest.testSingleConditionalStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/ConditionalStartEventTest.testSingleConditionalStartEvent1.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/ConditionalStartEventTest.testStartInstanceWithTrueConditionalStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/ConditionalStartEventTest.testStartInstanceWithVariableName.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/ConditionalStartEventTest.testTwoEqualConditionalStartEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/EventSubProcessStartConditionalEventTest.testFalseCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/EventSubProcessStartConditionalEventTest.testLoop.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/EventSubProcessStartConditionalEventTest.testNonInterruptingSetMultipleVariableInDelegate.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/EventSubProcessStartConditionalEventTest.testNonInterruptingVariableCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/EventSubProcessStartConditionalEventTest.testNonInterruptingVariableConditionWithHistory.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/EventSubProcessStartConditionalEventTest.testSetVariableInDelegate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/EventSubProcessStartConditionalEventTest.testSubProcessVariableCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/EventSubProcessStartConditionalEventTest.testTrueCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/EventSubProcessStartConditionalEventTest.testVariableCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/IntermediateConditionalEventTest.testCleanUpConditionalEventSubscriptions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/IntermediateConditionalEventTest.testFalseCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/IntermediateConditionalEventTest.testParallelVariableValue.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/IntermediateConditionalEventTest.testParallelVariableValueEqualConditions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/IntermediateConditionalEventTest.testSubProcessVariableValue.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/IntermediateConditionalEventTest.testTrueCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/IntermediateConditionalEventTest.testVariableValue.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/MixedConditionalEventTest.testCompactedExecutionTree | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/conditional/MixedConditionalEventTest.testCompensationWithConditionalEvents | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/EndEventTest.testConcurrentEndOfSameProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/MessageEndEventTest.testMessageEndEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/MessageEndEventTest.testMessageEndEventServiceTaskBehavior.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/SignalEndEventTest.catchSignalEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/SignalEndEventTest.processWithSignalEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/SignalEndEventTest.testCatchSignalEndEventInEmbeddedSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.subProcessConcurrentTerminate | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.subProcessNoTerminate | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.subProcessTerminate | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testCancelActivity | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testProcessTerminate | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateInCallActivity | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateInCallActivityConcurrent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateInCallActivityConcurrentMulitInstance | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateInCallActivityMulitInstance | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateInSubProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateInSubProcessConcurrent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateInSubProcessConcurrentMultiInstance | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateInSubProcessConcurrentShouldNotInvokeProcessEndListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateInSubProcessMultiInstance | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateInSubProcessSequentialConcurrentMultiInstance | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateInSubProcessShouldNotInvokeProcessEndListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateWithCallActivity | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/end/TerminateEndEventTest.testTerminateWithSubProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.subprocess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.subprocess2ndLevel.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchBpmnErrorThrownByJavaDelegateInCallActivityOnSubprocessSetsErrorVariables | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorInConcurrentEmbeddedSubprocesses.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorInConcurrentEmbeddedSubprocessesThrownByScriptTask.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOfInnerSubprocessOnOuterSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnCallActivity-parent.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnEmbeddedSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnEmbeddedSubprocessWithEmptyErrorCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnEmbeddedSubprocessWithoutErrorCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnParallelMultiInstance.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedDocumentError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnSequentialMultiInstance.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedDocumentError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnSubprocessSetsErrorVariables | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnSubprocessThrownByInterruptingEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnSubprocessThrownByNestedEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorOnSubprocessThrownByNonInterruptingEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByAbstractBpmnActivityBehavior.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByCallActivityOnCallActivity.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByCallActivityOnSubprocess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByCallActivityOnSubprocessSetsErrorCodeVariable | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByDelegateExpressionOnServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByExpressionOnServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByJavaDelegateOnCallActivity-child.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByJavaDelegateOnCallActivity-parent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByJavaDelegateOnEmbeddedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByJavaDelegateOnEmbeddedSubProcessInduction.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByJavaDelegateOnMultiInstanceServiceTaskParallel.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByJavaDelegateOnMultiInstanceServiceTaskSequential.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByJavaDelegateOnServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByJavaDelegateOnServiceTaskNotCancelActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByJavaDelegateOnServiceTaskWithErrorCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByJavaDelegateProvidedByDelegateExpressionOnServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownByMultiInstanceSubProcessSetsErrorCodeVariable | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchErrorThrownBySignallableActivityBehaviour.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchExceptionClassDelegateThrownByFollowUpTask.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchExceptionExpressionThrownByFollowUpScopeTask.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchExceptionExpressionThrownByFollowUpTask.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchExceptionThrownByExpressionOnServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchExceptionThrownByScriptTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testCatchSpecializedExceptionThrownByDelegate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testConcurrentExecutionsInterruptedOnDestroyScope.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testDeeplyNestedErrorThrown.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testDeeplyNestedErrorThrownOnlyAutomaticSteps.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testErrorThrownByJavaDelegateNotCaughtByOtherEventType.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testThrowErrorWithEmptyErrorCode.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testThrowErrorWithoutErrorCode.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testUncaughtBusinessExceptionWrongErrorCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testUncaughtErrorOnCallActivity-parent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testUncaughtErrorThrownByJavaDelegateOnCallActivity-parent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/BoundaryErrorEventTest.testUncaughtRuntimeException.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEndEventTest.testError.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEndEventTest.testErrorMessage.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEndEventTest.testErrorMessageExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventParseInvalidProcessTest.operatonErrorEventDefinitionMissingExpression.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testCatchBpmnErrorFromJavaDelegateInsideCallActivitySetsErrorVariable | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testCatchErrorEventSubprocessSetErrorVariables | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testCatchErrorFromCallActivitySetsErrorVariables | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testCatchErrorInEmbeddedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testCatchErrorThrownByAbstractBpmnActivityBehavior.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testCatchErrorThrownByDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testCatchErrorThrownByScriptTaskInEmbeddedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testCatchErrorThrownByScriptTaskInEmbeddedSubProcessWithErrorCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testCatchErrorThrownByScriptTaskInTopLevelProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testCatchErrorThrownByScriptTaskInsideSubProcessInTopLevelProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testErrorCodeTakesPrecedence.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testEventSubprocessTakesPrecedence.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testThrowErrorInLoop.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testThrowErrorInLoopFromCallActivityToEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testThrowErrorInLoopWithCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testThrowErrorInLoopWithMultipleSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testThrowErrorInScriptTaskInsideCallActivitiCatchInTopLevelProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testThrownAnErrorInEventSubprocessInSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventSubProcessTest.testThrownAnErrorInEventSubprocessInSubprocessDifferentTransaction.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ErrorEventTest.errorParent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ThrowErrorProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/ThrowErrorToCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/UnhandledBpmnErrorTest.subprocess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/UnhandledBpmnErrorTest.testUncaughtErrorOnCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/UnhandledBpmnErrorTest.testUncaughtErrorOnEventSubprocess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/UnhandledBpmnErrorTest.testUncaughtErrorSimpleProcess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/UnhandledBpmnErrorTest.testUnhandledErrorInEmbeddedSubprocess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/reviewSalesLead.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/error/testPropagateOutputVariablesWhileThrowError.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.invalidAttachement.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.invalidEscalationRefOnBoundaryEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.invalidEscalationRefOnEndEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.invalidEscalationRefOnEscalationEventSubprocess.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.invalidEscalationRefOnIntermediateThrowingEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.missingEscalationCodeOnEscalationEndEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.missingEscalationCodeOnIntermediateThrowingEscalationEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.missingEscalationRefOnEndEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.missingEscalationRefOnIntermediateThrowingEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.missingIdOnEscalation.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.multipleEscalationBoundaryEventsWithAndWithoutEscalationCode.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.multipleEscalationBoundaryEventsWithSameEscalationCode.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.multipleEscalationBoundaryEventsWithoutEscalationCode.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.multipleEscalationEventSubprocessWithAndWithoutEscalationCode.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.multipleEscalationEventSubprocessWithSameEscalationCode.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.multipleEscalationEventSubprocessWithoutEscalationCode.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventParseInvalidProcessTest.multipleInterruptingEscalationEventSubprocesses.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testCatchEscalationEventFromCallActivity.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testCatchEscalationEventFromEmbeddedSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testCatchEscalationEventFromMultiInstanceSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testCatchEscalationEventFromTopLevelProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testCatchEscalationEventInsideSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testEscalationEventSubprocessWithEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testEscalationEventSubprocessWithoutEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testInterruptingEscalationEventSubprocessWithCallActivity.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testInterruptingRetrieveEscalationCodeInSuperProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testInterruptingRetrieveEscalationCodeInSuperProcessWithoutEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testInterruptionEscalationEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testInterruptionEscalationEventSubprocessWithMultiInstanceSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testNonInterruptingEscalationTriggeredTwice.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testNonInterruptingEscalationTriggeredTwiceByIntermediateEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testNonInterruptingRetrieveEscalationCodeInSuperProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testNonInterruptingRetrieveEscalationCodeInSuperProcessWithoutEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testPreferEscalationEventSubprocessToBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testPropagateOutputVariablesWhileCatchEscalationOnCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testPropagateOutputVariablesWhileCatchInterruptingEscalationOnCallActivity.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testReThrowEscalationEventIsNotCatched.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testReThrowEscalationEventToBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testReThrowEscalationEventToBoundaryEventWithoutEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testReThrowEscalationEventToEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testRetrieveEscalationCodeVariableOnEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testRetrieveEscalationCodeVariableOnEventSubprocessWithoutEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testThrowEscalationEventFromEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventSubprocessTest.testThrowEscalationEventToEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.escalationParent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.interruptingEscalationBoundaryEventOnCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.nonInterruptingEscalationBoundaryEventOnCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testBoundaryEventWithEmptyEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testBoundaryEventWithEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testBoundaryEventWithoutEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testBoundaryEventWithoutEscalationRef.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testEscalationEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testImplicitNonInterruptingEscalationBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testInterruptingEscalationBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testInterruptingEscalationBoundaryEventOnMultiInstanceSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testInterruptingRetrieveEscalationCodeInSuperProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testInterruptingRetrieveEscalationCodeInSuperProcessWithoutEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testNonInterruptingEscalationBoundaryEventOnMultiInstanceSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testNonInterruptingRetrieveEscalationCodeInSuperProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testNonInterruptingRetrieveEscalationCodeInSuperProcessWithoutEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testParallelEscalationEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testPropagateOutputVariablesWhileCatchEscalationOnCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testPropagateOutputVariablesWhileCatchInterruptingEscalationOnCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testPropagateOutputVariablesWithoutCatchEscalation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testRetrieveEscalationCodeVariableOnBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testRetrieveEscalationCodeVariableOnBoundaryEventWithoutEscalationCode.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testThrowEscalationEventFromEmbeddedSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.testThrowEscalationEventHierarchical.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/EscalationEventTest.throwEscalationEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/testOutputVariablesWhileThrowEscalation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/testOutputVariablesWhileThrowEscalation2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/testOutputVariablesWhileThrowEscalationInSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/testOutputVariablesWhileThrowEscalationInSubProcessThreeLevels.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/testOutputVariablesWhileThrowEscalationThreeLevels.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/escalation/testOutputVariablesWhileThrowEscalationTwoLevels.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/link/LinkEventTest.testCatchLinkEventAfterEventBasedGatewayNotAllowed.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/link/LinkEventTest.testEventLinkMultipleSources.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/link/LinkEventTest.testInvalidEventLinkMultipleTargets.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/link/LinkEventTest.testValidEventLink.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageBoundaryEventTest.testBoundaryMessageEventConcurrent.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageBoundaryEventTest.testBoundaryMessageEventInsideSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageBoundaryEventTest.testBoundaryMessageEventOnSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageBoundaryEventTest.testBoundaryMessageEventOnSubprocessAndInsideSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageBoundaryEventTest.testBoundaryMessageEventOnSubprocessAndInsideSubprocessMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageBoundaryEventTest.testBoundaryMessageEventOnSubprocessWithIntermediateMessageCatch | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageBoundaryEventTest.testDoubleBoundaryMessageEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageBoundaryEventTest.testDoubleBoundaryMessageEventMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageBoundaryEventTest.testDoubleBoundaryMessageEventSameMessageId.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageBoundaryEventTest.testExpressionInBoundaryMessageEventName.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageBoundaryEventTest.testSingleBoundaryMessageEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testEventSubprocessBoundaryListenersInvoked | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testEventSubprocessListenersInvoked | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testExpressionInMessageNameInInterruptingSubProcessDefinition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testInterruptingActivityInstanceTree.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testInterruptingUnderProcessDefinition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testMultipleNonInterruptingInEmbeddedSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNestedEventSubprocessListenersInvoked | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNestedNonInterruptingEventSubprocessListenersInvoked | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingActivityInstanceTree.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingEventSubprocessListenersInvoked | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingInEmbeddedSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingInMultiParallelEmbeddedSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingInMultiSequentialEmbeddedSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingOutsideEmbeddedSubProcessWithReceiveTaskInsideEmbeddedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingUnderProcessDefinition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingUnderProcessDefinitionScope.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingWithAsyncConcurrentTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingWithParallelForkInsideEmbeddedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingWithReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingWithReceiveTaskInsideEmbeddedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingWithTerminatingEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testNonInterruptingWithUserTaskAndBoundaryEventInsideEmbeddedSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageEventSubprocessTest.testTwoInterruptingUnderProcessDefinition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageIntermediateEventTest.testConcurrentIntermediateMessageEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageIntermediateEventTest.testEmptyMessageNameFails.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageIntermediateEventTest.testExpressionInSingleIntermediateMessageEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageIntermediateEventTest.testSingleIntermediateMessageEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageIntermediateThrowEventTest.testSingleIntermediateThrowMessageEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageIntermediateThrowEventTest.testSingleIntermediateThrowMessageEventServiceTaskBehavior.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageNonInterruptingBoundaryEventTest.testNestedEvents.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageNonInterruptingBoundaryEventTest.testNonInterruptingEventInCombinationWithReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageNonInterruptingBoundaryEventTest.testNonInterruptingEventInCombinationWithReceiveTaskInConcurrentSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageNonInterruptingBoundaryEventTest.testNonInterruptingEventInCombinationWithReceiveTaskInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageNonInterruptingBoundaryEventTest.testNonInterruptingEventInCombinationWithUserTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageNonInterruptingBoundaryEventTest.testNonInterruptingEventInCombinationWithUserTaskInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageNonInterruptingBoundaryEventTest.testNonInterruptingWithUserTaskAndBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageNonInterruptingBoundaryEventTest.testSingleNonInterruptingBoundaryMessageEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testDeployStartAndIntermediateEventWithSameMessageDifferentProcesses | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testDeployStartAndIntermediateEventWithSameMessageDifferentProcesses2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testDeployStartAndIntermediateEventWithSameMessageInSameProcess | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testEmptyMessageNameFails.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testMessageStartEventAndNoneStartEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testMessageStartEventUsingCorrelationEngine | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testMultipleMessageStartEvents.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testSingleMessageStartEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testUsingExpressionWithDollarTagInMessageStartEventNameThrowsException.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/MessageStartEventTest.testUsingExpressionWithHashTagInMessageStartEventNameThrowsException.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/otherProcessWithNewInvoiceMessage.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/message/testSameMessageNameInSameProcessFails.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/InvalidProcessWithDuplicateSignalNames.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/InvalidProcessWithMultipleInterruptingSignalEventSubProcesses.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/InvalidProcessWithMultipleSignalStartEvents.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/InvalidProcessWithNoSignalName.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/InvalidProcessWithSignalNoId.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/InvalidProcessWithSignalNoRef.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEndEventTest.parent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventConcurrencyTest.testSignalWithCompletedExecution.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventExpressionNameTest.testSignalCatchBoundary.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventExpressionNameTest.testSignalCatchIntermediate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventExpressionNameTest.testSignalStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventExpressionNameTest.testSignalStartEventInEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventExpressionNameTest.testSignalThrowEnd.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventExpressionNameTest.testSignalThrowIntermediate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventExpressionNameTest.throwAlertSignalAsync.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventPayloadTests.catchSignalWithPayloadIntermediate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventPayloadTests.catchSignalWithPayloadStart.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventPayloadTests.throwEndSignalEventWithAllLocalVariablesPayload.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventPayloadTests.throwSignalWithAllOptions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventPayloadTests.throwSignalWithAllVariablesPayload.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventPayloadTests.throwSignalWithBusinessKeyPayload.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventPayloadTests.throwSignalWithExpressionPayload.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventPayloadTests.throwSignalWithPayload.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTest.signalStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTest.signalStartEvent_v2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTest.testNoContinuationWhenSignalInterruptsThrowingActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTest.testNonInterruptingSignal.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTest.testNonInterruptingSignalStartEventInEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTest.testNonInterruptingSignalWithSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTest.testOtherSignalStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTest.testProcessesWithMultipleSignalStartEvents.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live, (vii) implicit-end, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTest.testSignalBoundaryOnSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTest.testSignalStartEventInEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTest.testThrownSignalInEventSubprocessInSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTests.catchAlertSignal.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTests.catchAlertSignalBoundary.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTests.catchAlertSignalBoundaryWithReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTests.catchAlertTwiceAndTerminate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTests.catchAlertTwiceAndTerminate2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTests.catchMultipleSignals.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTests.throwAbortSignal.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTests.throwAlertSignal.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTests.throwAlertSignalAsync.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/SignalEventTests.throwAlertSignalAsynch.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/testPropagateOutputVariablesWhileThrowSignal.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/signal/testPropagateOutputVariablesWhileThrowSignal2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/start/StartEventOperatonFormDefinitionParseTest.shouldNotParseOperatonFormDefinitionAndFormKey.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/start/StartEventOperatonFormDefinitionParseTest.shouldNotParseOperatonFormDefinitionUnsupportedBinding.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/start/StartEventOperatonFormDefinitionParseTest.shouldParseOperatonFormDefinitionDeploymentBinding.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/start/StartEventOperatonFormDefinitionParseTest.shouldParseOperatonFormDefinitionLatestBinding.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/start/StartEventOperatonFormDefinitionParseTest.shouldParseOperatonFormDefinitionMultipleStartEvents.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/start/StartEventOperatonFormDefinitionParseTest.shouldParseOperatonFormDefinitionVersionBinding.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventFullHistoryTest.testSetProcessVariablesFromTaskWhenTimerOnTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testExpressionOnTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testInterruptingTimerDuration.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testMultipleOutgoingSequenceFlows.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testMultipleOutgoingSequenceFlowsOnSubprocess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testMultipleOutgoingSequenceFlowsOnSubprocessMi.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testMultipleTimersOnUserTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testRecalculateUnchangedExpressionOnTimerCurrentDateBased.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testRepeatingTimerWithCancelActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testTimerInSingleTransactionProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerEventTest.testTimerOnNestingOfSubprocesses.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.shouldReevaluateTimerCycleWhenDue.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testFailingTimeCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testJoin.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testMultipleOutgoingSequenceFlows.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testMultipleOutgoingSequenceFlowsOnSubprocess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testMultipleOutgoingSequenceFlowsOnSubprocessMi.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testMultipleTimersOnUserTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testReceiveTaskWithBoundaryTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testTimerOnConcurrentMiTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testTimerOnConcurrentSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testTimerOnConcurrentTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testTimerOnEmbeddedSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testTimerOnMiUserTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testTimerWithCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/BoundaryTimerNonInterruptingEventTest.testUpdateTimerRepeat.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/IntermediateTimerEventTest.testCatchingTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/IntermediateTimerEventTest.testExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/IntermediateTimerEventTest.testExpressionRecalculateCurrentDateBased.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/IntermediateTimerEventTest.testRecalculateTimeCycleExpressionCurrentDateBased.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/IntermediateTimerEventTest.testTimeCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.shouldEvaluateExpressionStartTimerEventInEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testCycleDateStartTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testCycleWithLimitStartTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testDurationStartTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testExpressionStartTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testFailingTimeCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testFixedDateStartTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testNonInterruptingFailingTimeCycleInEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testNonInterruptingStartTimerEventInEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testNonInterruptingStartTimerEventInMultiInstanceEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testNonInterruptingStartTimerEventSubProcessInMultiInstanceSubProcessWithInterruptingBoundaryTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testNonInterruptingStartTimerEventSubProcessInParallelMiSubProcessWithInterruptingBoundaryTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testNonInterruptingStartTimerEventSubProcessInSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testNonInterruptingStartTimerEventSubProcessWithParallelMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testNonInterruptingStartTimerEventWithTwoEventSubProcesses.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testNonInterruptingTimeCycleInEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testPriorityInTimerCycleEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testRecalculateExpressionStartTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testStartTimerEventInEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testStartTimerEventSubProcessInMultiInstanceSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testStartTimerEventSubProcessInMultiInstanceSubProcessWithInterruptingBoundaryTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testStartTimerEventSubProcessInMultiInstanceSubProcessWithNonInterruptingBoundaryTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testStartTimerEventSubProcessInParallelMultiInstanceSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testStartTimerEventSubProcessInParallelMultiInstanceSubProcessWithInterruptingBoundaryTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testStartTimerEventSubProcessInParallelMultiInstanceSubProcessWithNonInterruptingBoundaryTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testStartTimerEventSubProcessInSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testStartTimerEventSubProcessWithUserTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testStartTimerEventWithTwoEventSubProcesses.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testTimeCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testTimerShouldNotBeRecreatedOnDeploymentCacheReboot.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testTimerShouldNotBeRemovedWhenUndeployingOldVersion.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/StartTimerEventTest.testVersionUpgradeShouldCancelJobs.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/TimerRecalculationTest.testFinishedJob.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/TimerRecalculationTest.testMessageJob.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/event/timer/simpleProcessWithCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveCatchEventTest.testExclusiveCatchEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveCatchEventTest.testExclusiveCatchEventConcurrent | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveCatchEventTest.testNonExclusiveCatchEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveEndEventTest.testExclusiveEndEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveEndEventTest.testNonExclusiveEndEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveStartEventTest.testExclusiveStartEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveStartEventTest.testNonExclusiveStartEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveTaskTest.testExclusiveSequence2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveTaskTest.testExclusiveSequence3.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveTaskTest.testExclusiveService.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveTaskTest.testExclusiveServiceConcurrent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveTaskTest.testNonExclusiveService.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveThrowEventTest.testExclusiveThrowEvent | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveThrowEventTest.testExclusiveThrowEventConcurrent | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveThrowEventTest.testNonExclusiveThrowEvent | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/exclusive/ExclusiveTimerEventTest.testCatchingTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenerTest.testExecutionListenerOnTerminateEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenerTest.testMultiInstanceCancelation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenerTest.testOnBoundaryEvents.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenerTest.testOnCancellingBoundaryEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenerTest.testScriptListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenerTest.testScriptResourceListener.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenerTest.testThrowBpmnErrorInEndScriptListenerAndSubprocessWithCatch.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenersCurrentActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenersFieldInjectionProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenersProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/executionlistener/ExecutionListenersStartEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/external/ExternalTaskParseTest.testParseExternalTaskWithExpressionTopic.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/external/ExternalTaskParseTest.testParseExternalTaskWithStringTopic.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/external/ExternalTaskParseTest.testParseExternalTaskWithoutTopic.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/EventBasedGatewayTest.testCatchAlertAndTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/EventBasedGatewayTest.testCatchSignalAndMessageAndTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/EventBasedGatewayTest.testConnectedToActivity.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/EventBasedGatewayTest.testEventInvalidSequenceFlow.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/EventBasedGatewayTest.testTimeCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/EventBasedGatewayTest.throwAlertSignal.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testBigLoop | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testDecideBasedOnBeanMethod.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testDecideBasedOnBeanProperty.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testDecideBasedOnListOrArrayOfBeans.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testDecisionFunctionality.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testDefaultSequenceFlow.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testDivergingExclusiveGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testInvalidMethodExpression.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testLoopWithManyIterations | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testMergingExclusiveGateway.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testMultipleValidConditions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testNoIdOnSequenceFlow.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live, (viii) uncontrolled-flow, (ix) unconditioned-last-route | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testNoSequenceFlowSelected.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ExclusiveGatewayTest.testWhitespaceInExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (v) expression-parse-trees, (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.AsyncConcurrentExecutions.ParallelGateway | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.AsyncConcurrentExecutions.ParallelInclusiveGateway | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testDecideBasedOnBeanMethod.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testDecideBasedOnBeanProperty.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testDecideBasedOnListOrArrayOfBeans.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testDecisionFunctionality.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testDefaultSequenceFlow.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testDivergingInclusiveGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testInvalidMethodExpression.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testJoinAfterCall.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testJoinAfterCallSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testJoinAfterEventBasedGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testJoinAfterEventBasedGatewayContainedInSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testJoinAfterEventBasedGatewayInSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testJoinAfterNestedScopes.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testJoinAfterParallelMultiInstanceSubProcess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testJoinAfterSequentialMultiInstanceSubProcess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testJoinAfterSubprocesses.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testLoop.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testLoopingInclusiveGateways | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testMergingInclusiveGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testMergingInclusiveGatewayAsync.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testNoIdOnSequenceFlow.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testNoSequenceFlowSelected.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testParentActivationOnNonJoiningEnd.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testPartialMergingInclusiveGateway.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testSplitMergeSplit.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/InclusiveGatewayTest.testWhitespaceInExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testAsyncParallelGateway | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testAsyncParallelGatewayAfterScopeTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testCompletingJoin | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testCompletingJoinInSubProcess | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testExplicitParallelGatewayAfterSignalBehavior.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testForkFollowedByOnlyEndEvents | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testForkJoin.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testImplicitParallelGatewayAfterSignalBehavior.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testNestedForkJoin.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testNestedForksFollowedByEndEvents | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testParallelGatewayBeforeAndInSubProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testRecyclingExecutionWithCallActivity.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testSplitMergeNoWaitstates | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testUnbalancedForkJoin.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live, (x) nested-forks | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testUnstructuredConcurrencyTwoForks | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/gateway/ParallelGatewayTest.testUnstructuredConcurrencyTwoJoins | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testConditionalCatchAfterEventGateway.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testMessageBoundaryEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testMessageCatchAfterEventGateway.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testMessageCatchEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testMessageEndEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testMessageStartEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testMessageThrowEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testNoneEndEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testNoneThrowEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testSignalCatchAfterEventGateway.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testTimerCatchAfterEventGateway.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputEventTest.testTimerCatchEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputElValue | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalClasspathScriptValue | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalClasspathScriptValueAsBean | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalClasspathScriptValueAsVariable | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalDeploymentScriptValue | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalDeploymentScriptValueAsBean | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalDeploymentScriptValueAsVariable | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalScriptValue | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalScriptValueAsBean | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputExternalScriptValueAsVariable | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputListElValues | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputListMixedValues | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputMapElKey | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputMapElMixedKey | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputMapElValues | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputMultipleElValue | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputMultipleMixedValue | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputNested | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputNestedListValues | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputNullValue | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputScriptValue | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputScriptValueAsBean | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputScriptValueAsVariable | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInputStringConstantValue | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testInterruptingEventSubprocessIoSupport | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testMIOutputMappingDisallowed.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testNonInterruptingEventSubprocessIoSupport | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputElValue | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalClasspathScriptValue | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalClasspathScriptValueAsBean | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalClasspathScriptValueAsVariable | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalDeploymentScriptValue | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalDeploymentScriptValueAsBean | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalDeploymentScriptValueAsVariable | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalScriptValue | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalScriptValueAsBean | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputExternalScriptValueAsVariable | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputListElValues | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputListMixedValues | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputListNestedValues | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputMapElKey | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputMapElMixedKey | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputMapElValues | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputMappingOnErrorBoundaryEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputMappingOnMessageBoundaryEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputMappingOnTimerBoundaryEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputMultipleElValue | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputMultipleMixedValue | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputNested | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputNullValue | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputPlainTask.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputScriptValue | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputScriptValueAsBean | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputScriptValueAsVariable | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testOutputStringConstantValue | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testParallelMIActivityIoSupport.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testParallelMISubprocessIoSupport.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testScopeActivityInstanceId.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testSequentialMIActivityIoSupport.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testSequentialMISubprocessIoSupport.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testSubprocessIoSupport.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/iomapping/InputOutputTest.testThrowErrorInScriptInputOutputMapping | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/JobPrioritizationBpmnConstantValueTest.testTimerStartEventPriorityOnActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/JobPrioritizationBpmnConstantValueTest.testTimerStartEventPriorityOnProcessDefinition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/JobPrioritizationBpmnTest.testParsePriorityOnNonAsyncActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/boundaryTimerJobPrioProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/eventSubprocessTimerJobPrioProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/intermediateSignalAsyncProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/intermediateSignalCatchJobPrioProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/intermediateTimerJobPrioProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/invalidPrioProcess.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/jobPrioExpressionProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/jobPrioProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/miBodyAsyncProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/miInnerAsyncProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/oneTimerProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/signalStartJobPrioProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/job/subProcessJobPrioProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailSendTaskTest.testCcAndBcc.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailSendTaskTest.testHtmlMail.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailSendTaskTest.testSendEmail.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailSendTaskTest.testSimpleTextMail.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailSendTaskTest.testSimpleTextMailMultipleRecipients.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailSendTaskTest.testTextMailExpressions.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailServiceTaskTest.testCcAndBcc.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailServiceTaskTest.testHtmlMail.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailServiceTaskTest.testSendEmail.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailServiceTaskTest.testSimpleTextMail.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailServiceTaskTest.testSimpleTextMailMultipleRecipients.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/mail/EmailServiceTaskTest.testTextMailExpressions.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.callActivityWithBoundaryErrorEvent.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.callActivityWithBoundaryErrorEventSequential.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.externalSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.sequentialUserTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testAct901.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testCatchErrorThrownByParallelAbstractBpmnActivityBehavior.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testCatchErrorThrownByParallelDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testCatchErrorThrownBySequentialAbstractBpmnActivityBehavior.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testCatchErrorThrownBySequentialDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedMultiInstanceTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedParallelCallActivity.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedParallelCallActivityCompletionCondition.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedParallelCallActivityWithTimer.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedParallelSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedParallelSubProcessWithTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedParallelUserTasks.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedSequentialCallActivity.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedSequentialCallActivityWithTimer.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedSequentialSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedSequentialSubProcessWithTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testNestedSequentialUserTasks.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelCallActivityWithTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelMITasksExecutionListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelReceiveTasks.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelScriptTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelScriptTasksCompletionCondition.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelSubProcessAllAutomatic.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelSubProcessCompletionCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelSubProcessWithTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelUserTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelUserTasksBasedOnCollection.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (v) expression-parse-trees, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelUserTasksBasedOnCollectionExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelUserTasksCompletionCondition.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelUserTasksCustomExtensions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelUserTasksExecutionAndTaskListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testParallelUserTasksWithTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (v) expression-parse-trees, (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialCallActivity.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialCallActivityWithList.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialCallActivityWithTimer.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialMITasksExecutionListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialScriptTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialScriptTasksCompletionCondition.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialServiceTaskWithClass.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialServiceTaskWithClassAndCollection.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialSubProcessCompletionCondition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialSubProcessEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.testSequentialSubProcessWithTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/multiinstance/MultiInstanceTest.throwingErrorEventSubProcess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parallel/ParallelTest.testParallel.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testEmptyOperatonInSourceThrowsError.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testEmptyOperatonInTargetThrowsError.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testEmptyOperatonOutSourceThrowsError.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testEmptyOperatonOutTargetThrowsError.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testExpressionParsingErrors | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidAsyncAfterEventBasedGateway | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidExecutionListenerClassDefinition | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidExecutionListenerDelegateDefinition | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidProcessDefinition.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidProcessWithoutStartEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidSequenceFlowInAndOutEventSubProcess.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidSubProcessWithCompensationStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidSubProcessWithConditionalStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidSubProcessWithErrorStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidSubProcessWithEscalationStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidSubProcessWithMessageStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidSubProcessWithSignalStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidSubProcessWithTimerStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidSubProcessWithoutStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidTransactionWithCompensationStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidTransactionWithConditionalStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidTransactionWithErrorStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidTransactionWithEscalationStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidTransactionWithMessageStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidTransactionWithSignalStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testInvalidTransactionWithTimerStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testMultipleTimerStartEvents.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testNoOperatonInSourceThrowsError.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testNoOperatonInTargetThrowsError.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testNoOperatonOutSourceThrowsError.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testNoOperatonOutTargetThrowsError.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseAsyncActivityWrappedInMultiInstanceBody | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseAsyncActivityWrappedInMultiInstanceBodyWithAsyncMultiInstance | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseAsyncBoundaryEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseAsyncMultiInstanceBody | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseCollaborationPlane.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseCompensationEndEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseCompensationStartEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseConditionalBoundaryEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseDefinitionWithDeprecatedActivitiNamespace | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseDefinitionWithOperatonNamespace | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseDiagramInterchangeElements.bpmn20 | yes | DIVERGENT | - | no | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseDiagramInterchangeElementsForUnknownModelElements.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseEmptyExtensionProperty.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseEscalationBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseEscalationEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseEscalationIntermediateThrowingEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseEscalationStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseEventSubprocessConditionalStartEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseIntermediateConditionalEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseInvalidConditionalBoundaryEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseInvalidEventSubprocessConditionalStartEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseInvalidIntermediateConditionalEvent | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseMultipleStartEvent.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseNamespaceInConditionExpressionType.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseProcessDefinitionEmptyTtl.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseProcessDefinitionFSP.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseProcessDefinitionInvalidTtl.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseProcessDefinitionMalformedStringTtl.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseProcessDefinitionNegativeTtl.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseProcessDefinitionStartable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseProcessDefinitionStringTtl.bpmn20 | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseProcessDefinitionTtl.bpmn20 | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseProcessDefinitionWithoutTtl.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseProcessDefinitionXXE.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseSignalStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseSwitchedSourceAndTargetRefsForAssociations.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseWithBpmnNamespacePrefix.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testParseWithMultipleDocumentation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/BpmnParseTest.testXMLParsingErrors | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/FoxFailedJobParseListenerTest.testInnerMultiInstanceActivityWithFailedJobRetryTimeCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/FoxFailedJobParseListenerTest.testMultiInstanceBodyAndInnerActivityWithFailedJobRetryTimeCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/FoxFailedJobParseListenerTest.testMultiInstanceBodyWithFailedJobRetryTimeCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/FoxFailedJobParseListenerTest.testSignal.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/FoxFailedJobParseListenerTest.testTimer.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/FoxFailedJobParseListenerTest.testUserTask.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/parse/OperatonFailedJobParseListenerTest.testUserTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/receivetask/ReceiveTaskTest.multiParallelReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/receivetask/ReceiveTaskTest.multiParallelReceiveTaskBoundary.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/receivetask/ReceiveTaskTest.multiParallelReceiveTaskCompensate.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/receivetask/ReceiveTaskTest.multiSequentialReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/receivetask/ReceiveTaskTest.multiSubProcessReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/receivetask/ReceiveTaskTest.parallelGatewayReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/receivetask/ReceiveTaskTest.simpleReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/receivetask/ReceiveTaskTest.singleReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/receivetask/ReceiveTaskTest.subProcessReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/receivetask/ReceiveTaskTest.testWaitStateBehavior.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/ruletask/RuleTaskTest.testJavaDelegate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testDefaultExternalScript.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testDefaultExternalScriptAsBean.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testDefaultExternalScriptAsVariable.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testNotExistingImport.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInClasspath.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInClasspathAsBean.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInClasspathAsVariable.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInDeployment.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInDeploymentAsBean.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptInDeploymentAsVariable.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptNotFoundInClasspath.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ExternalScriptTaskTest.testScriptNotFoundInDeployment.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ScriptTaskTest.testGroovyScriptExecution.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ScriptTaskTest.testGroovySetVariableThroughExecutionInScript.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ScriptTaskTest.testPreviousTaskShouldNotHandleException | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ScriptTaskTest.testScriptEvaluationException | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/scripttask/ScriptTaskTest.testSetScriptResultToProcessVariable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sendtask/SendTaskTest.testActivityName.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sendtask/SendTaskTest.testJavaDelegate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/ConditionalScriptSequenceFlowTest.testScriptExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedConditionExpressionError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/ConditionalScriptSequenceFlowTest.testScriptExpressionWithNonBooleanResult.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedConditionExpressionError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/ConditionalScriptSequenceFlowTest.testScriptResourceExpression.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedConditionExpressionError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/ConditionalSequenceFlowTest.testNoExpressionTrueThrowsException.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/ConditionalSequenceFlowTest.testUelExpression.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/ConditionalSequenceFlowTest.testValueAndMethodExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/DefaultSequenceFlowTest.testDefaultSequenceFlowOnTask.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/SequenceFlowTest.testTakeAllOutgoingFlowsFromNonScopeTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/SequenceFlowTest.testTakeAllOutgoingFlowsFromScopeTask.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/UncontrolledFlowTest.testSubProcessTwoOutgoingFlowsCorrelateMessage.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/sequenceflow/UncontrolledFlowTest.testSubProcessTwoOutgoingFlowsEndProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/ExpressionServiceTaskTest.testBackwardsCompatibleExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/ExpressionServiceTaskTest.testSetServiceResultToProcessVariables.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/JavaServiceTaskTest.testExceptionHandling.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/JavaServiceTaskTest.testExpressionFieldInjection.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/JavaServiceTaskTest.testFieldInjection.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/JavaServiceTaskTest.testGetBusinessKeyFromDelegateExecution.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/JavaServiceTaskTest.testIllegalUseOfResultVariableName.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/JavaServiceTaskTest.testJavaServiceDelegation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/JavaServiceTaskTest.testUnexistingClassDelegation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/MethodExpressionServiceTaskTest.testSetServiceResultToProcessVariables.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/RepeatingServiceTaskTest.testMultipleInvocationsInSameTransation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/ServiceTaskClassDelegateActivityBehaviorTest.testExceptionThrownBySecondScopeServiceTaskIsNotHandled | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/ServiceTaskDelegateExpressionActivityBehaviorTest.testExceptionThrownBySecondScopeServiceTaskIsNotHandled | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/ServiceTaskExpressionActivityBehaviorTest.testExceptionThrownBySecondScopeServiceTaskIsNotHandled | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/ServiceTaskVariablesTest.testSerializedVariablesBothAsync.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/servicetask/ServiceTaskVariablesTest.testSerializedVariablesThirdAsync.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/shell/ShellTaskTest.testEchoShellLinux.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/shell/ShellTaskTest.testEchoShellMac.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/shell/ShellTaskTest.testEchoShellWindows.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/InterruptingEventSubProcessTest.testCancelEventSubscriptions | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/InterruptingEventSubProcessTest.testCancelTimer | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/InterruptingEventSubProcessTest.testKeepCompensation | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/InterruptingEventSubProcessTest.testTimeCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.fixSystemFailureProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testActivityInstanceTreeNestedCmd | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testActivityInstanceTreeNestedCmdAfterTx | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testDoubleNestedSimpleSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testNestedSimpleSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testNestedSimpleSubProcessWithoutEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testNestedSimpleSubprocessWithTimerOnInnerSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testNestedSubProcessesWithoutEndEvents.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testSimpleAutomaticSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testSimpleParallelSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testSimpleParallelSubProcessWithTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testSimpleSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testSimpleSubProcessWithConcurrentTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testSimpleSubProcessWithTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testSimpleSubProcessWithoutEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testTwoNestedSubProcessesInParallelWithTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testTwoSubProcessInParallel.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/SubProcessTest.testTwoSubProcessInParallelWithinSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testCancelBoundaryNoTransactionFails.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testCancelEndConcurrent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testCancelEndNoTransactionFails.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testCompensateSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testCompensateTransactionWithEventSubprocess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testMultiInstanceTx.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testMultipleCancelBoundaryFails.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testMultipleCompensationOfCancellationOfMultipleTx.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testNestedCancelInner.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testNestedCancelOuter.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testParseWithDI.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testSimpleCase.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/subprocess/transaction/TransactionSubProcessTest.testWaitstateCompensationHandler.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/CustomTaskAssignmentTest.testAssigneeAssignment.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/CustomTaskAssignmentTest.testCandidateGroupAssignment.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/CustomTaskAssignmentTest.testCandidateUserAssignment.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/CustomTaskAssignmentTest.testOverwriteExistingAssignments.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/CustomTaskAssignmentTest.testOverwriteExistingAssignmentsFromVariable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/CustomTaskAssignmentTest.testReleaseTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerDelegateCompletionTest.testCompletionIsPossibleOnTimeout.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerErrorThrowTest.testThrowErrorOnCreateScriptListenerAndCatchOnUserTask.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerTest.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerTest.testMultipleTimeoutTaskListeners.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerTest.testRecalculateTimeoutTaskListenerDuedateCreationDateBased.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerTest.testRecalculateTimeoutTaskListenerDuedateCreationDateBasedWithDefinedBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerTest.testScriptListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerTest.testScriptResourceListener.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerTest.testTimeoutTaskListenerCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerTest.testTimeoutTaskListenerDate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerTest.testTimeoutTaskListenerDuration.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/TaskListenerTest.testTimeoutTaskListenerNotCalledWhenTaskCompletedByBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/tasklistener/builtin/BuiltinTaskListenerTest.shouldExecuteBuiltinTaskListerInOrderAfterModification | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/InitiatorTest.testInitiator.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskAssigneeTest.testTaskAssignee.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskAssignmentExtensionsTest.testAssigneeExtension.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskAssignmentExtensionsTest.testCandidateGroupsExtension.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskAssignmentExtensionsTest.testCandidateUsersExtension.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskAssignmentExtensionsTest.testDuplicateAssigneeDeclaration.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskAssignmentExtensionsTest.testMixedCandidateUserDefinition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskCandidateTest.testMixedCandidateUserAndGroup.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskCandidateTest.testMultipleCandidateGroups.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskCandidateTest.testMultipleCandidateUsers.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskCandidateTest.testSingleCandidateGroup.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskDueDateExtensionsTest.testDueDateExtension.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskDueDateExtensionsTest.testDueDateStringExtension.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskDueDateExtensionsTest.testRelativeDueDate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskFollowUpDateExtensionsTest.testUserTaskFollowUpDate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskPriorityExtensionsTest.testPriorityExtension.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/TaskPriorityExtensionsTest.testPriorityExtensionString.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskBpmnModelExecutionContextTest.shouldGetBpmnModelElementInstanceOnTimeout.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskOperatonFormDefinitionParseTest.shouldNotParseOperatonFormDefinitionAndFormKey.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskOperatonFormDefinitionParseTest.shouldNotParseOperatonFormDefinitionUnsupportedBinding.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskOperatonFormDefinitionParseTest.shouldParseOperatonFormDefinitionDeploymentBinding.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskOperatonFormDefinitionParseTest.shouldParseOperatonFormDefinitionLatestBinding.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskOperatonFormDefinitionParseTest.shouldParseOperatonFormDefinitionVersionBinding.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskOperatonFormDefinitionParseTest.shouldParseTwoUserTasksWithOperatonFormDefinition.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskTest.testCompleteAfterParallelGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskTest.testComplexScenarioWithSubprocessesAndParallelGateways | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskTest.testQuerySortingWithParameter.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskTest.testSimpleProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/UserTaskTest.testTaskPropertiesNotNull.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/bpmn/usertask/groupTest | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/cmmn/listener/VariableListenerTest.testVariableListenerWithProcessTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/cmmn/processtask/ProcessTaskTest.testProcessInstanceCompletesInOneGo.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/cmmn/processtask/ProcessTaskTest.testStartProcessInstanceAsync.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/cmmn/processtask/subProcessWithError | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/cmmn/processtask/subProcessWithThrownError | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/cmmn/sentry/SentryEntryCriteriaTest.noop.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/cmmn/stage/AutoCompleteTest.testProcessTasksOnStage | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/AbstractCompetingTransactionsOptimisticLockingTest.shouldDetectConcurrentDeletionOfExecutionForTaskInsert.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CancelAcquiredJobTest.testBothJobsAcquiredAtSameTime | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingCompleteTaskSetVariableTest.testCompleteTaskSetLocalVariable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingExternalTaskFetchingTest.testCompetingExternalTaskFetching.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingForkTest.testCompetingFork.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingJobAcquisitionTest.testCompetingJobAcquisitions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingJoinTest.testCompetingJoins.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingMessageCorrelationTest.catchMessageProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingMessageCorrelationTest.eventSubprocess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingMessageCorrelationTest.testConcurrentEndExecutionListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingMessageCorrelationTest.testConcurrentMessageCorrelationAndTreeCompaction.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingMessageCorrelationTest.testConcurrentMessageCorrelationTwiceAndTreeCompaction.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingProcessCompletionTest.testCompetingEnd.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingSentrySatisfactionTest.oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingSignalsTest.testCompetingSignals.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingSubprocessCompletionTest.testCompetingSubprocessEnd.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/CompetingSuspensionTest.testCompetingSuspension.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/ConcurrentJobExecutorTest.testCompetingJobExecutionDefaultRetryStrategy.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/ConcurrentJobExecutorTest.testCompetingJobExecutionFoxRetryStrategy.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/ConcurrentVariableUpdateTest.process.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/concurrency/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/businessruletask/DmnBusinessRuleTaskTest.testDecisionRef.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/businessruletask/DmnBusinessRuleTaskTest.testDecisionRefCompositeExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/businessruletask/DmnBusinessRuleTaskTest.testDecisionRefDeploymentBinding.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/businessruletask/DmnBusinessRuleTaskTest.testDecisionRefExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/businessruletask/DmnBusinessRuleTaskTest.testDecisionRefLatestBinding.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/businessruletask/DmnBusinessRuleTaskTest.testDecisionRefVersionBinding.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/result/DmnBusinessRuleTaskResultMappingTest.testCollectEntries.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/result/DmnBusinessRuleTaskResultMappingTest.testCustomOutputMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/result/DmnBusinessRuleTaskResultMappingTest.testDefaultMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/result/DmnBusinessRuleTaskResultMappingTest.testInvalidMapping.bpmn20 | no | INVALID_INPUT | - | - | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/result/DmnBusinessRuleTaskResultMappingTest.testOverrideVariable.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/result/DmnBusinessRuleTaskResultMappingTest.testResultList.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/result/DmnBusinessRuleTaskResultMappingTest.testSingleEntry.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/result/DmnBusinessRuleTaskResultMappingTest.testSingleResult.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/dmn/result/DmnDecisionResultTest.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/form/deployment/OperatonFormDefinitionDeployerTest.shouldDeployProcessWithOperatonFormDefinitionBindingDeployment | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/form/deployment/OperatonFormDefinitionDeployerTest.shouldDeployProcessWithOperatonFormDefinitionBindingLatest | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/form/deployment/OperatonFormDefinitionDeployerTest.shouldDeployProcessWithOperatonFormDefinitionBindingVersion | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/form/deployment/OperatonFormDefinitionDeploymentTest.simpleBPMN | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/CAM-9934 | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testBoundaryErrorCancel | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testBoundarySignalCancel | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testCancelProcessInstanceInSubprocess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testCancelProcessInstanceInUserTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testCancelProcessWithParallelGateway | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testEndParallelJoin | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testEndTerminateEventCancel | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testEndTerminateEventCancelInSubprocess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testEndTerminateEventCancelWithSubprocess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testEndTerminateEventWithCallActivity | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testEventSubprocessErrorCancel | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testEventSubprocessMessageCancel | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testEventSubprocessSignalCancel | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testIntermediateTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testParallelMultiInstanceSubProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testSequentialMultiInstanceSubProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testSimpleSubProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testSingleEndActivity | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testSingleEndEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testSingleEndEventAfterParallelJoin | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testSingleEndEventAndSingleEndActivity | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testTwoEndActivities | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceStateTest.testTwoEndEvents | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.startEventTypesForEventSubprocess.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testBoundaryCancelEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testBoundaryCompensateEvent.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testBoundaryErrorEvent.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testCallSimpleSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testCaseCallActivity.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testEndParallelJoin | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testEvents | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testHistoricActivityInstanceForEventsQuery.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testHistoricActivityInstanceGatewayEndTimes.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testHistoricActivityInstanceNoop.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testHistoricActivityInstanceProperties.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testHistoricActivityInstanceQuery.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testHistoricActivityInstanceQueryByCompleteScope | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testHistoricActivityInstanceReceive.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testHistoricActivityInstanceTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testInterruptingBoundaryMessageEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testInterruptingBoundarySignalEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testInterruptingBoundaryTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testMultiInstanceReceiveActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testMultiInstanceScopeActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testNonInterruptingBoundaryMessageEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testNonInterruptingBoundarySignalEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testNonInterruptingBoundaryTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testScopeActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testSorting.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityInstanceTest.testUserTaskStillRunning.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityStatisticsQueryTest.calledProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityStatisticsQueryTest.testAnotherSingleTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityStatisticsQueryTest.testMultipleRunningTasks.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityStatisticsQueryTest.testSingleTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricActivityStatisticsQueryTest.testWithCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricCaseActivityInstanceTest.oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricDecisionInstanceTest.processWithBusinessRuleTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricDecisionInstanceTest.processWithBusinessRuleTask_.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricDecisionInstanceTest.testDecisionEvaluatedWithDecisionServiceInsideDelegateExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricDecisionInstanceTest.testDecisionEvaluatedWithDecisionServiceInsideDelegation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricDecisionInstanceTest.testDecisionEvaluatedWithDecisionServiceInsideEndListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricDecisionInstanceTest.testDecisionEvaluatedWithDecisionServiceInsideExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricDecisionInstanceTest.testDecisionEvaluatedWithDecisionServiceInsideStartListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricDecisionInstanceTest.testDecisionEvaluatedWithDecisionServiceInsideTakeListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricIncidentQueryTest.testQueryByCauseIncidentId.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricIncidentTest.testCreateHistoricIncidentForNestedExecution.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricIncidentTest.testCreateRecursiveHistoricIncidentsForNestedCallActivities.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogQueryTest.testQueryByJobPriority.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testAsyncContinuation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testAsyncContinuationWithFollowUp.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testAsyncContinuationWithLongId.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testBoundaryTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testCatchingSignalEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testDifferentExceptions.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testIntermediateTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testStartTimerEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testStartTimerEventInsideEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testSubProcessWithErrorEndEvent.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testSuperProcessWithCallActivity.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testTerminateEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testThrowExceptionMessageTruncation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testThrowExceptionWithoutMessage.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricJobLogTest.testThrowingSignalEventAsync.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceStateTest.testWithCallActivity | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testAsyncStartActivityId-sub.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testBusinessKey.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testEndTimeAndEndActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testHistoricProcessInstanceDeleteAsync.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testHistoricProcessInstanceQueryActivityIdInWithIncident | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testHistoricProcessInstanceQueryWithIncidents | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testLongProcessDefinitionKey.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testProcessInstanceShouldBeActive.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testQueryByCaseInstanceId.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testQueryByCaseInstanceIdHierarchy-sub.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testQueryByCaseInstanceIdHierarchy-super.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testQueryWithRootIncidents.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testStartActivityId-sub.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricProcessInstanceTest.testStartActivityId-super.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricTaskDetailTest.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricTaskInstanceTest.testHistoricTaskInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricTaskInstanceTest.testHistoricTaskInstanceAssignmentListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricTaskInstanceTest.testHistoricTaskInstanceQuery.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricTaskInstanceTest.testHistoricTaskInstanceQueryByProcessVariableValue.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricTaskInstanceTest.testHistoricTaskInstanceQueryProcessFinished.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricTaskInstanceTest.testHistoricTaskInstanceQuerySorting.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricTaskInstanceTest.testQueryByCaseInstanceIdHierarchy.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricTaskInstanceUpdateTest.testHistoricTaskInstanceUpdate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceScopeTest.testInputMappings.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceScopeTest.testSetVariableLocalOnServiceTaskInsideParallelBranch | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceScopeTest.testSetVariableLocalOnServiceTaskInsideSubProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceScopeTest.testSetVariableLocalOnTaskInsideParallelBranch | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceScopeTest.testSetVariableOnServiceTaskInsideParallelBranch | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceScopeTest.testSetVariableOnServiceTaskInsideSubProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testCallSimpleSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testCallSubProcessSettingVariableOnStart.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testForkParallelGatewayTreeCompaction.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testHistoricProcessInstanceDeleteCascadesCorrectly.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testHistoricVariableInstanceRevision.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testHistoricVariableInstanceRevisionAsync.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testImplicitVariableUpdate.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testJoinInclusiveGatewayLocalVariableOnLastJoiningExecution.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testJoinParallelGatewayLocalVariableOnLastJoiningExecution.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testNestedForkParallelGatewayTreeCompaction.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testNestedJoinInclusiveGatewayLocalVariableOnLastJoiningExecution.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testNestedJoinParallelGatewayLocalVariableOnLastJoiningExecution.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testNoImplicitUpdateOnHistoricValues.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testParallel.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testParallelNoWaitState.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testSimple.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testSimpleNoWaitState.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testSubProcessDataInputOutput.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testSubProcessEndsSuperProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoricVariableInstanceTest.testTwoSubProcessInParallelWithinSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/HistoryLevelTest.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/asyncTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/calledProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/calledProcessWaiting.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/checkCreditProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/oneAsyncTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/orderProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/simpleSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/subProcessSetVariableOnStart.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/useroperationlog/UserOperationLogQueryTest.testQueryJobRetryOperationsById.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/history/useroperationlog/UserOperationLogTaskTest.testOnlyTaskCompletionIsLogged.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/io/SkipOutputMappingOnCanceledActivitiesTest.oneExternalTaskWithOutputMappingAndCatchingErrorBoundaryEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/io/SkipOutputMappingOnCanceledActivitiesTest.oneSubprocessWithOutputMappingAndCatchingErrorBoundaryEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/IntermediateTimerEventTest.testCatchingTimerEvent.bpmn20 | yes | EQUIVALENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/JobAcquisitionBackoffIdleTest.testShortTimerOnUserTaskWithExpression.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/JobDefinitionDeploymentTest.testAsyncContinuation.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/JobDefinitionDeploymentTest.testAsyncContinuationOfActivityWrappedInMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/JobDefinitionDeploymentTest.testAsyncContinuationOfMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/JobDefinitionDeploymentTest.testEventBasedGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/JobDefinitionDeploymentTest.testMultipleProcessesWithinDeployment.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/JobDefinitionDeploymentTest.testMultipleTimerBoundaryEvents.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/JobDefinitionDeploymentTest.testTimerBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/JobDefinitionDeploymentTest.testTimerIntermediateEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/JobDefinitionDeploymentTest.testTimerStartEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/JobExecutorAcquireJobsForPriorityRangeTest.jobPrioProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (viii) uncontrolled-flow | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/SimpleAsyncDelayProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/delegateThrowsException.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/jobAsyncBeforeCreationWithinParseListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/jobAsyncBothCreationWithinParseListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/jobCreationWithinParseListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/jobFailingOnFlush.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/jobPrioProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/processWithTimerCatch.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/processWithTimerStart.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/simpleAsyncProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/simpleAsyncProcessVersion2.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/jobexecutor/timerJobPrioProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/junit5/PackagePrivateTest | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/junit5/PackagePrivateTest.shouldOverrideClassAnnotation | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/junit5/ProcessEngineExtensionClassDeploymentTest | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/junit5/ProcessEngineExtensionClassDeploymentTest.testDeploymentOnMethodOverridesClass | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/junit5/ProcessEngineExtensionJunit5Test.extensionUsageExample.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/junit5/ProcessEngineExtensionParameterizedJunit5Test.extensionUsageExample.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/junit5/ProcessEngineExtensionParentClassDeployment | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/junit5/registerExtension/RegisterProcessEngineExtensionTest.registeredExtensionUsageExample | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/logging/ProcessDataLoggingContextTest.shouldLogFailureFromEventSubprocessInSubprocessTaskContext.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/repository/one.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/repository/three_.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/repository/two.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/repository/twoProcesses.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| engine/src/test/resources/org/operaton/bpm/engine/test/service/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/service/twoTasksProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/deploy/BPMNParseListenerTest.shouldInvokeParseIoMapping.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/deploy/BPMNParseListenerTest.testAlterActivityBehaviors.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/deploy/BPMNParseListenerTest.testAlterProcessDefinitionKeyWhenDeploying.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/el/ExpressionBeanAccessTest.testConfigurationBeanAccess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testExecutionEventSubscriptionsMi | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testExecutionEventSubscriptionsScope | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testExecutionExternalTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testExecutionIncidentParallel | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testExecutionJobsParallel | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testExecutionJobsScope | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testExecutionTasksMi | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testExecutionTasksParallel | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testExecutionTasksScope | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testProcessInstanceEventSubscriptions | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testProcessInstanceIncident | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testProcessInstanceJobs | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionCachedEntityStateTest.testProcessInstanceTasks | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testForkAndJoinDifferentSequenceLength.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testForkAndJoinSameSequenceLength.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testForkAndJoinThreeBranchesDifferentSequenceLength.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testForkDifferentSequenceLengthInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testForkDifferentSequenceLengthWithAsyncEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testForkDifferentSequenceLengthWithoutWaitStates.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testForkReplaceBy.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testForkReplaceByThreeBranches.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testForkSameSequenceLengthInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testForkSameSequenceLengthWithAsyncEndEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testForkSameSequenceLengthWithoutWaitStates.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testInterruptingBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testLoop.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testNonInterruptingBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testParallelMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testSequence.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testSequenceInsideSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/ExecutionSequenceCounterTest.testSequentialMultiInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/entity/JobEntityTest.testLongProcessDefinitionKey.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testDeleteCachedHistoricDetails.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testDeleteHistoricProcessInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testDeleteRunningHistoricProcessInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testHistoricDetailActivityInstanceIdForInactiveScopeExecution | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testHistoricDetailActivityInstanceIdForInactiveScopeExecutionAsyncBefore | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testHistoricDetailQueryMixed.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testHistoricFormProperties.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testHistoricFormPropertiesOnReEnteringActivity.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testHistoricProcessInstanceVariableValueEquals.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testHistoricTaskInstanceQueryProcessVariableValueEquals.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testHistoricTaskInstanceQueryTaskVariableValueEquals.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testHistoricTaskInstanceQueryVariableInParallelBranch.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testHistoricTaskInstanceVariableUpdates.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testHistoricVariableUpdatesAllTypes.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testSetVariableOnProcessInstanceWithTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testVariableUpdates.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/history/FullHistoryTest.testVariableUpdatesAreLinkedToActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/jobexecutor/oneJobProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/scripting/ScriptBeanAccessTest.testConfigurationBeanAccess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/testing/ProcessEngineRuleClassDeploymentTest | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/testing/ProcessEngineRuleClassDeploymentTest.testDeploymentOnMethodOverridesClass | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/testing/ProcessEngineRuleJunit4Test.ruleUsageExample.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/testing/ProcessEngineRuleParameterizedJunit4Test.ruleUsageExample.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/testing/ProcessEngineRuleParentClassDeployment | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/testing/ProcessEngineTestCaseTest.testSimpleProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/org/operaton/bpm/engine/test/standalone/variablescope/VariableScopeTest.testVariableNamesScope.bpmn20 | yes | DIVERGENT | - | yes | - |
| engine/src/test/resources/processes/subProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| engine/src/test/resources/processes/superProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/CollaborationParserTest | no | INVALID_INPUT | - | - | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/DataObjectTest | no | INVALID_INPUT | - | - | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/DataStoreTest | no | INVALID_INPUT | - | - | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/DefinitionsTest.shouldImportEmptyDefinitions | no | INVALID_INPUT | - | - | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/DefinitionsTest.shouldNotAffectComments | no | INVALID_INPUT | - | - | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/DefinitionsTest.shouldNotAffectCommentsResult | no | INVALID_INPUT | - | - | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/DefinitionsTest.shouldNotImportWrongOrderedSequence | no | INVALID_INPUT | - | - | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/GenerateIdTest | no | INVALID_INPUT | - | - | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/ProcessTest.shouldImportProcess | no | INVALID_INPUT | - | - | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/ReferenceTest.shouldFindReferenceWithNamespace | no | INVALID_INPUT | - | - | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/ResourceRolesTest | no | INVALID_INPUT | - | - | - |
| model-api/bpmn-model/src/test/resources/org/operaton/bpm/model/bpmn/instance/TextAnnotationTest | no | INVALID_INPUT | - | - | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/cfg/invoice-it.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/ear/paAsEjbJar-process.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/ear/paAsEjbModule-process.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/ear/process1.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/ear/process2.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/spring/timer/timer-start-event-process | no | INVALID_INPUT | - | - | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/war/TestWarDeploymentWithBrokenBpmnXml.testXmlInvalid.bpmn20 | no | INVALID_INPUT | - | - | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/war/groovy.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/war/groovyAsync.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/war/testDeployProcessArchiveUnchanged.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/war/testDeployProcessArchiveV1.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/war/testDeployProcessArchiveV2.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/war/testDeployProcessArchiveV3.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/deployment/war/testProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/RetryConfigurationTest.testResolveRetryConfigBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiBeanCallActivityResolutionTest.calledProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiBeanCallActivityResolutionTest.callingProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedVariableNameError |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiBeanCallActivityResolutionTest.callingProcessConditionalFlow.bpmn20 | yes | DIVERGENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiBeanDependentScoped.testResolveBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiBeanDependentScoped.testResolveBeanFromJobExecutor.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiBeanResolutionOnDeploymentTest.testTimerStartWithBeanExpression.bpmn20 | no | INVALID_INPUT | - | - | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiBeanResolutionTest.testResolveBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiBeanResolutionTest.testResolveBeanFromJobExecutor.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiBeanResolutionTwoEnginesTest.testResolveBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiBeanSignallableActivityBehaviorResolutionTest.testResolveBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiCallActivityVersionTagTest.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiCallActivityVersionTagTest.subProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiDelegateBeanResolutionTest.testResolveBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/CdiDelegateBeanResolutionTest.testResolveBeanFromJobExecutor.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/JobExecutorRequestContextTest.testResolveBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/JobExecutorRequestContextTest.testScoping.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/cdi/JobExecutorRequestContextTest.testScopingExclusiveJobs.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/classloading/DeserializableVariableTest.testVariableDeserializationOnProcessApplicationRestart.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/classloading/JavaDelegateResolutionTest.testResolveClass.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/classloading/JavaDelegateResolutionTest.testResolveClassFromJobExecutor.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/classloading/SerializableVariableTest.testResolveVariable.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/classloading/SignallableActivityBehaviorResolutionTest.testResolveClass.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/classloading/SignallableActivityBehaviorResolutionTest.testResolveClassFromJobExecutor.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/classloading/TaskListenerResolutionTest.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/classloading/deployment/RedeployProcessClassloadingTest.testRedeployClassloading.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/condition/ConditionalStartEventTest.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/connect/PaConnectSupportTest.connectorServiceTask.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/context/CallActivityContextSwitchTest.calledProcessASync.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/context/CallActivityContextSwitchTest.calledProcessSync.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/context/CallActivityContextSwitchTest.calledProcessSyncNoWait.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/context/CallActivityContextSwitchTest.mainProcessASync.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/context/CallActivityContextSwitchTest.mainProcessASyncAfter.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/context/CallActivityContextSwitchTest.mainProcessASyncBefore.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/context/CallActivityContextSwitchTest.mainProcessSync.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/context/CallActivityContextSwitchTest.mainProcessSyncNoWait.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/context/InvocationContextTest-message | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/context/InvocationContextTest-signalTask | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/context/InvocationContextTest-timer | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/delegation/DelegatedVariableMappingTest.testCallSubProcessWithDelegatedVariableMapping.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/delegation/DelegatedVariableMappingTest.testCallSubProcessWithDelegatedVariableMappingExpression.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/delegation/simpleSubProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/dmn/BusinessRuleProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/dmn/BusinessRuleTaskVersionTagTest.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/drools/TestDeploymentWithDroolsTaskFails.testDeployDroolsFails.bpmn20 | no | INVALID_INPUT | - | - | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/SFSBDelegateTest.testBeanResolution.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/SFSBDelegateTest.testBeanResolutionFromClient.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/SLSBDelegateTest.testBeanResolution.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/SLSBDelegateTest.testBeanResolutionFromClient.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/SLSBExceptionInDelegateTest.callProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/SLSBExceptionInDelegateTest.testOriginalExceptionFromEjbReachesCaller.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/SingletonBeanDelegateTest.testBeanResolution.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/SingletonBeanDelegateTest.testBeanResolutionFromClient.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/local/LocalSFSBInvocationTest.testInvokeBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/local/LocalSLSBInvocationTest.callbackProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/local/LocalSLSBInvocationTest.testInvokeBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/local/LocalSLSBInvocationTest.testStartProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/local/LocalSingletonBeanInvocationTest.testInvokeBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/remote/RemoteSFSBInvocationTest.testInvokeBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/remote/RemoteSLSBInvocationTest.testInvokeBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/remote/RemoteSingletonBeanInvocationTest.testInvokeBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/request/JobExecutorRequestContextLocalInvocationTest.testContextPropagationEjbLocal.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/request/JobExecutorRequestContextRemoteInvocationTest.testContextPropagationEjbRemote.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/ejb/request/JobExecutorRequestContextSFSBDelegateTest.testScopingSFSB.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/el/BusinessRuleProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/el/elServiceTaskProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/el/elStartFormProcessWithFormData.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/el/elTaskFormProcessWithFormData.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/error/CatchErrorFromProcessApplicationTest.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/error/CatchErrorFromProcessApplicationTest.delegateExpression.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/error/CatchErrorFromProcessApplicationTest.delegateExpression.parallelMultiInstance.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/error/CatchErrorFromProcessApplicationTest.delegateExpression.sequentialMultiInstance.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/error/CatchErrorFromProcessApplicationTest.parallelMultiInstance.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/error/CatchErrorFromProcessApplicationTest.sequentialMultiInstance.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/event/ProcessApplicationEventSupportTest.testExecutionListener.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/event/ProcessApplicationEventSupportTest.testTaskListener.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/jodatime/JodaTimeClassloadingTest.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/jpa/TransactionIntegrationTest.testAsyncDelegateNewTx.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/jpa/TransactionIntegrationTest.testDelegateParticipateInApplicationTx.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/message/IntermediateMessageCatchEventTest.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/modification/ModificationContextSwitchTest.testModificationClassloading.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/scriptengine/OperatonScriptResourceTest.exampleprocess | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/scriptengine/PaLocalScriptEngineCallActivityConditionTest.calledProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/scriptengine/PaLocalScriptEngineCallActivityConditionTest.callingProcessScriptConditionalFlow.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedConditionExpressionError |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spin/SpinClassloadingTest | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spin/feel/feel-spin-input-output | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spin/feel/feel-spin-json-process | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spin/feel/feel-spin-process | yes | OUT_OF_SCOPE | - | - | UnsupportedConditionExpressionError |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spin/feel/feel-spin-xml-process | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spin/implicitProcessVariableUpdate | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spin/implicitTaskVariableUpdate | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spin/paContextSwitch.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spin/paContextSwitchCustomSerializer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (v) expression-parse-trees | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spring/SpringExpressionResolvingTest.testResolveBean.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/spring/SpringExpressionResolvingTest.testResolveBeanFromJobExecutor.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/transactions/AsyncJobExecutionTest.failingTransactionListener.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/transactions/AsyncJobExecutionTest.testAsyncServiceTasks.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/transactions/AsyncJobExecutionWithRollbackTest.transactionRollbackInServiceTask.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/transactions/AsyncJobExecutionWithRollbackTest.transactionRollbackInServiceTaskWithCustomRetryCycle.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/transactions/TransactionIntegrationTest.testApplicationFailure.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/transactions/TransactionIntegrationTest.testProcessFailure.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/functional/transactions/TransactionIntegrationTest.testTxSuccess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/invoice-it.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/AsyncIntermediateThrowSignalEventTest.catchAlertSignalBoundaryWithBoundarySignalEvent.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/AsyncIntermediateThrowSignalEventTest.throwAlertSignalWithIntermediateCatchSignalEvent.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/FailedJobCommandTest.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/ImmediatelyFailing.bpmn20 | yes | DIVERGENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/IndependentJobExecutionTest.process1.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/IndependentJobExecutionTest.process2.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/JobPrioritizationDuringDeploymentTest.timerStart.bpmn20 | no | INVALID_INPUT | - | - | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/JobPrioritizationTest.intermediateMessage.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/JobPrioritizationTest.priorityProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/JobPrioritizationTest.serviceTask.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/JobPrioritizationTest.userTask.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/ManagedJobExecutorTest.testManagedExecutorUsed.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/SignalEventCatchBoundaryWithVariablesTest.catchAlertSignalBoundaryWithReceiveTask.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/SignalEventCatchBoundaryWithVariablesTest.throwAlertSignalWithDelegate.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/TimeoutTaskListenerExecution.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/TimerExecution.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jobexecutor/TimerRecalculation.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/jsonpath-process | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/oneTaskProcess | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/testDeployProcessArchive.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/integration-tests-engine/src/test/resources/org/operaton/bpm/integrationtest/testDeployProcessArchiveWithoutActivitiCdi.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/load-test/src/test/resources/processes/http-only-process | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| qa/load-test/src/test/resources/processes/item-approval | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| qa/load-test/src/test/resources/processes/pure-js-process | yes | EQUIVALENT | - | yes | - |
| qa/load-test/src/test/resources/processes/script-only-process | yes | EQUIVALENT | - | yes | - |
| qa/load-test/src/test/resources/processes/simple-process | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/AsyncStartAndTimerPerformanceTest.test | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/BoundaryEventPerformanceTest.interruptingOnConcurrentTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/BoundaryEventPerformanceTest.interruptingOnTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/BoundaryEventPerformanceTest.nonInterruptingOnConcurrentTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/BoundaryEventPerformanceTest.nonInterruptingOnTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/EmbeddedSubprocessPerformanceTest.async1Subprocess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/EmbeddedSubprocessPerformanceTest.async2Subprocesses | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/EmbeddedSubprocessPerformanceTest.async3Subprocesses | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/EmbeddedSubprocessPerformanceTest.sync1Subprocess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/EmbeddedSubprocessPerformanceTest.sync2Subprocesses | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/EmbeddedSubprocessPerformanceTest.sync3Subprocesses | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/ExclusiveGatewayPerformanceTest.sync1gateway | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/ExclusiveGatewayPerformanceTest.sync2gateways | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/ExclusiveGatewayPerformanceTest.sync5gateways | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/IntermediateCatchPerformanceTest.singleMessage | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/MultiInstancePerformanceTest.oneAsyncServiceTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/MultiInstancePerformanceTest.subProcessWithAsyncCallActivity | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/SequencePerformanceTest.asyncSequence15Steps | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/SequencePerformanceTest.asyncSequence1Step | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/SequencePerformanceTest.asyncSequence5Steps | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/SequencePerformanceTest.syncSequence15Steps | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/SequencePerformanceTest.syncSequence1Step | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/SequencePerformanceTest.syncSequence5Steps | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/StartEventPerformanceTest.messageStartEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/StartEventPerformanceTest.noneStartEvent | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/bpmn/UserTaskPerformanceTest.singleTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/dmn/DmnBusinessRuleTaskTest.businessRuleTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/performance-tests-engine/src/test/resources/org/operaton/bpm/qa/performance/engine/dmn/DmnBusinessRuleTaskTest.noop | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/ManagedJobExecutorTest.shouldExecuteJob.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/deployment/simpleServiceTaskProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/persistence/TransactionIntegrationTest.shouldPropagateErrorOnException.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/persistence/TransactionIntegrationTest.shouldRollbackInServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/persistence/TransactionIntegrationTest.shouldRollbackInServiceTaskWithCustomRetryCycle.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/persistence/TransactionIntegrationTest.shouldRollbackOnException.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/persistence/TransactionIntegrationTest.shouldRollbackOnExceptionInTransactionListener.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/persistence/TransactionIntegrationTest.shouldSucceed.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/persistence/TransactionIntegrationTest.shouldThrowException.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/persistence/UserTransactionIntegrationTest.shouldMarkAsRollbackOnly.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/persistence/UserTransactionIntegrationTest.shouldNotStoreProcessInstance.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| quarkus-extension/engine/deployment/src/test/resources/org/operaton/bpm/quarkus/engine/test/persistence/UserTransactionIntegrationTest.shouldSucceed.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| spring-boot-starter/starter-rest/src/test/resources/bpmn/test | yes | EQUIVALENT | - | yes | - |
| spring-boot-starter/starter/src/test/resources/bpmn/async-service-task | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| spring-boot-starter/starter/src/test/resources/bpmn/eventing | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| spring-boot-starter/starter/src/test/resources/bpmn/eventingWithBoundary | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| spring-boot-starter/starter/src/test/resources/bpmn/eventingWithIntermediateCatch | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| spring-boot-starter/starter/src/test/resources/bpmn/eventingWithTaskAssignee | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| spring-boot-starter/starter/src/test/resources/bpmn/spin-java8-model | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| spring-boot-starter/starter/src/test/resources/bpmn/test | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| spring-boot-starter/starter/src/test/resources/bpmn/test.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ExternalTaskAssert-hasActivityId | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ExternalTaskAssert-hasTopicName | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ExternalTaskAssert-localVariables | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/JobAssert-hasActivityId | yes | DIVERGENT | - | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/JobAssert-hasDeploymentId | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/JobAssert-hasDueDate | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/JobAssert-hasExceptionMessage | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/JobAssert-hasExecutionId | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/JobAssert-hasId | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/JobAssert-hasProcessInstanceId | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/JobAssert-hasRetries | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessDefinitionAssert-hasActiveInstances | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-calledProcessInstance-subProcess1 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-calledProcessInstance-subProcess2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-calledProcessInstance-superProcess1 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-calledProcessInstance-superProcess2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-claim | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-complete | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-completeExternalTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-execute | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-externalTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-fetchAndLock | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-findDuplicateNames | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-findDuplicateNamesOnTaskAndGateway | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-findInTwoPools | yes | OUT_OF_SCOPE | - | - | UnsupportedCollaborationError |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-findTest | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-job | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-processDefinition | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-processDefinition2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-task | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessEngineTests-unclaim | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-calledProcessInstance-subProcess1 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-calledProcessInstance-subProcess2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-calledProcessInstance-superProcess1 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-calledProcessInstance-superProcess2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-externalTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-hasBusinessKey | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-hasNoVariables | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-hasNotPassed | yes | DIVERGENT | - | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-hasPassed | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-hasPassedInOrder | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-hasPassedInOrder-loop | yes | DIVERGENT | - | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-hasProcessDefinitionKey-1 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-hasProcessDefinitionKey-2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-hasVariables | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isActive | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isEnded | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isNotWaitingAt | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isNotWaitingFor | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isNotWaitingFor-2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isStarted | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isSuspended | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isWaitingAt | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isWaitingAt-ActivityTreeTests | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isWaitingAt-AsyncUserTask | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isWaitingAt-Subprocesses | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isWaitingFor | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isWaitingFor-2 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isWaitingForJoinAt | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isWaitingForJoinAt2 | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (vi) default-history-time-to-live, (x) nested-forks | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-isWaitingForJoinAt3 | yes | DIVERGENT | - | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-job | yes | DIVERGENT | - | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-jobEventSubprocess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-task | yes | DIVERGENT | - | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/ProcessInstanceAssert-variables | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-hasCandidateGroup | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-hasCandidateGroupAssociated | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-hasCandidateUser | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-hasCandidateUserAssociated | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-hasDefinitionKey | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-hasDescription | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-hasDueDate | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-hasFormKey | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-hasId | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-hasName | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-isAssignedTo | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/bpmn/TaskAssert-isNotAssigned | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/core/src/test/resources/cmmn/ProcessTaskAssert-calledProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| test-utils/assert/qa/src/test/resources/simpleProcess | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| webapps/assembly/src/test/resources/processes/another-failing-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/another-user-task-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/call-activity | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/calling-user-task-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/dynamic-call-activity | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/failing-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/finished-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/multi-tenancy-call-activity | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| webapps/assembly/src/test/resources/processes/nested-call-activity | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/nested-calling-user-task-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/process-with-two-parallel-failing-services | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/simple-user-task-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/two-parallel-call-activities-calling-different-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/two-parallel-call-activities-calling-same-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/user-task-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/variables-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/test/resources/processes/variables-process-with-call-activity | yes | EQUIVALENT | - | yes | - |

## operaton-other (158)

| Category | Count |
| --- | ---: |
| EQUIVALENT | 50 |
| EQUIVALENT_BY_EXCEPTION | 81 |
| DIVERGENT | 0 |
| OUT_OF_SCOPE | 23 |
| TOOL_ERROR | 0 |
| INVALID_INPUT | 4 |
| Total | 158 |

| Exception | Count |
| --- | ---: |
| (ii) gateway-names | 6 |
| (iii) pass-through-gateways | 6 |
| (v) expression-parse-trees | 0 |
| (vi) default-history-time-to-live | 74 |
| (vii) implicit-end | 2 |
| (viii) uncontrolled-flow | 1 |
| (ix) unconditioned-last-route | 0 |
| (x) nested-forks | 0 |
| (viii) uncontrolled-flow, engine error at the inserted gateway | 0 |

| Divergence | Count |
| --- | ---: |
| DIVERGENT, every difference has a warning | 0 |
| DIVERGENT, some difference has no warning | 0 |

| Refusal | Count | Models |
| --- | ---: | --- |
| UnsupportedEventFeatureError: boundary event '...' compensates '...' through the handler '...' its 'bpmn:association' targets | 22 | qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/interruptingEventSubprocessCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/simpleCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/subprocessCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/subprocessConcurrentCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/subprocessParallelCreateCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/subprocessParallelThrowCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/transactionCancelCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/concurrentCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/interruptingEventSubProcessCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/interruptingEventSubProcessNestedCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/nestedCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/nestedMultiInstanceCompensationThrowInnerProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/nestedMultiInstanceCompensationThrowOuterProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/nonInterruptingEventSubProcessCompensationProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/parallelMultiInstanceCompensationDefaultHandlerProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/parallelMultiInstanceCompensationSingleActivityHandlerProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/parallelMultiInstanceCompensationSubProcessHandlerProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/sequentialMultiInstanceCompensationDefaultHandlerProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/sequentialMultiInstanceCompensationSingleActivityHandlerProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/sequentialMultiInstanceCompensationSubProcessHandlerProcess.bpmn20, qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/simpleCompensationProcess.bpmn20, webapps/assembly/src/main/runtime/develop/resources/pa3/complex-process |
| UnsupportedCallActivityError: 'calledElementBinding="versionTag"' pins a version tag | 1 | webapps/assembly/src/main/runtime/develop/resources/pa5/call-activities-with-references |

| Model | Deploys as written | Category | Exceptions | Rebuild deploys | Construct or step |
| --- | --- | --- | --- | --- | --- |
| clients/java/client/src/it/resources/failing-output-mapping-model | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| clients/java/client/src/it/resources/model/ExternalTaskCustomExtensionPropertiesIT.oneExternalTaskWithCustomProperties.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| clients/java/client/src/it/resources/model/ExternalTaskCustomExtensionPropertiesIT.oneExternalTaskWithoutCustomProperties.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| clients/java/qa/engine-variable-test/src/main/resources/my-workflow | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| clients/java/qa/engine-variable-test/src/main/resources/workflow | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vi) default-history-time-to-live | yes | - |
| distro/run/assembly/resources/dummyResource/dummy | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/gson/externalTaskProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/gson/oneTaskProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/gson/oneTaskProcessAsync.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/gson/oneTaskProcessInstanceModification.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/gson/oneTaskProcessMigrationV1.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/gson/oneTaskProcessMigrationV2.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/gson/oneTaskProcessModification.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways, (vii) implicit-end, (viii) uncontrolled-flow | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/gson/oneTaskProcessRestart.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/gson/oneTaskProcessTimer.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/gson/oneTaskProcessTimerJob.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/useroperationlog/annotation/oneTaskProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/useroperationlog/oneTaskProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-710/src/main/resources/org/operaton/bpm/qa/upgrade/useroperationlog/timerBoundaryEventProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-712/src/main/resources/org/operaton/bpm/qa/upgrade/async/oneAsyncTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-712/src/main/resources/org/operaton/bpm/qa/upgrade/batch/deploymentaware/oneTaskProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-712/src/main/resources/org/operaton/bpm/qa/upgrade/batch/deploymentaware/twoTasksProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-712/src/main/resources/org/operaton/bpm/qa/upgrade/customretries/failingTimerJob.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-714/src/main/resources/org/operaton/bpm/qa/upgrade/variable/oneTaskProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-instance-migration/test-fixture-715/src/main/resources/org/operaton/bpm/qa/upgrade/batch/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-715/src/main/resources/org/operaton/bpm/qa/upgrade/migration/oneTaskProcess-source.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-715/src/main/resources/org/operaton/bpm/qa/upgrade/migration/oneTaskProcess-target.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-716/src/main/resources/org/operaton/bpm/qa/upgrade/externaltask/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-716/src/main/resources/org/operaton/bpm/qa/upgrade/job/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-716/src/main/resources/org/operaton/bpm/qa/upgrade/pvm/asyncInclusiveGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-716/src/main/resources/org/operaton/bpm/qa/upgrade/pvm/asyncParallelGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-718/src/main/resources/org/operaton/bpm/qa/upgrade/job/SetJobRetriesWithDueDateScenario.oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-719/src/main/resources/org/operaton/bpm/qa/upgrade/batch/SetRemovalTimeToProcessInstanceScenario.oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-719/src/main/resources/org/operaton/bpm/qa/upgrade/httl/process_without_httl.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-719/src/main/resources/org/operaton/bpm/qa/upgrade/variables/JpaEntitiesScenario.oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/authorization/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/boundary/nestedNonInterruptingMessageBoundaryEventOnInnerSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/boundary/nestedNonInterruptingMessageBoundaryEventOnOuterSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/boundary/nestedNonInterruptingTimerBoundaryEventOnInnerSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/boundary/nestedNonInterruptingTimerBoundaryEventOnOuterSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/boundary/nonInterruptingMessageBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/boundary/nonInterruptingTimerBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/interruptingEventSubprocessCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/simpleCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/subprocessCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/subprocessConcurrentCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/subprocessParallelCreateCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/subprocessParallelThrowCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/transactionCancelCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/eventsubprocess/interruptingMessageEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/eventsubprocess/nestedInterruptingErrorEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/eventsubprocess/nestedInterruptingMessageEventSubprocessParallel.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/eventsubprocess/nestedNonInterruptingMessageEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/eventsubprocess/nestedNonInterruptingMessageEventSubprocessNestedSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/eventsubprocess/nestedParallelNonInterruptingMessageEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/eventsubprocess/nonInterruptingMessageEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/eventsubprocess/parallelNestedNonInterruptingMessageEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/eventsubprocess/twoLevelNestedNonInterruptingMessageEventSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live, (vii) implicit-end | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/gateway/eventBasedGatewayProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/job/asyncBeforeParallelMultiInstanceSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/job/asyncBeforeParallelMultiInstanceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/job/asyncBeforeSequentialMultiInstanceSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/job/asyncBeforeSequentialMultiInstanceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/multiinstance/nestedSequentialMultiInstanceSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/multiinstance/parallelMultiInstanceReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/multiinstance/parallelMultiInstanceSubprocessNonInterruptingBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/multiinstance/sequentialMultiInstanceReceiveTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/multiinstance/sequentialMultiInstanceSubprocess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/multiinstance/sequentialMultiInstanceSubprocessNonInterruptingBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/task/nestedOneScopeTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/task/nestedOneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/task/nestedParallelScopeTasksProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/task/nestedParallelTasksProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/task/oneScopeTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/task/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/task/parallelScopeTasksProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-72/src/main/resources/org/operaton/bpm/qa/upgrade/task/parallelTasksProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/boundary/nonInterruptingMessageBoundaryEvent.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/concurrentCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/interruptingEventSubProcessCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/interruptingEventSubProcessNestedCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/nestedCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/nestedMultiInstanceCompensationThrowInnerProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/nestedMultiInstanceCompensationThrowOuterProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/nonInterruptingEventSubProcessCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/parallelMultiInstanceCompensationDefaultHandlerProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/parallelMultiInstanceCompensationSingleActivityHandlerProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/parallelMultiInstanceCompensationSubProcessHandlerProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/sequentialMultiInstanceCompensationDefaultHandlerProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/sequentialMultiInstanceCompensationSingleActivityHandlerProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/sequentialMultiInstanceCompensationSubProcessHandlerProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-73/src/main/resources/org/operaton/bpm/qa/upgrade/compensation/simpleCompensationProcess.bpmn20 | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| qa/test-db-instance-migration/test-fixture-75/src/main/resources/org/operaton/bpm/qa/upgrade/deployment/processWithoutIsExecutableAttribute.bpmn20 | no | INVALID_INPUT | - | - | - |
| qa/test-db-instance-migration/test-fixture-77/src/main/resources/org/operaton/bpm/qa/upgrade/variable/simpleProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-78/src/main/resources/org/operaton/bpm/qa/upgrade/json/simpleProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-instance-migration/test-fixture-79/src/main/resources/org/operaton/bpm/qa/upgrade/json/simpleProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/cleanup/oneTaskProcess.bpmn20 | yes | EQUIVALENT | - | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/oneTaskProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/processWithAsyncServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/processWithCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/processWithEventSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/processWithExternalTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/processWithMultiInstanceCallActivity.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/processWithParallelGateway.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/processWithParallelGatewayAndAsyncServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/processWithParallelGatewayAndServiceTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/processWithUserTask.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/processWithUserTaskAndTimer.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/simpleSubProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| qa/test-db-rolling-update/rolling-update-util/src/main/resources/org/operaton/bpm/qa/rolling/update/subProcess.bpmn20 | yes | EQUIVALENT_BY_EXCEPTION | (vi) default-history-time-to-live | yes | - |
| spring-boot-starter/starter-qa/integration-test-plugins/spin/spin-dataformat-json-jackson/src/main/resources/spin-java8-model | yes | EQUIVALENT | - | yes | - |
| spring-boot-starter/starter-qa/integration-test-plugins/spin/spin-dataformat-json-jackson/src/main/resources/spin-model | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa1/obtain-schufa | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa1/order-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa1/process-with-exclusive-gateway | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa1/process-with-sub-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa1/simple-external-task | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa2/sorting-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa2/two-parallel-call-activities-calling-different-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa2/two-parallel-call-activities-calling-same-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa2/user-task-identity-links | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa2/user-task-without-a-name | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/Execution | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/HelloTrackProcess | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/another-failing-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/brokenProcess | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/call-activity | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/calling-call-activity | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/change-variable-instance | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/complex-process | yes | OUT_OF_SCOPE | - | - | UnsupportedEventFeatureError |
| webapps/assembly/src/main/runtime/develop/resources/pa3/failing-after-async-after | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/failing-error-message | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/failing-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/failing-subprocess | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/failing-timer-start-event | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/forms | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/fox-invoice_generated_forms | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/invoice/invoice | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa3/multiple-failed-service-tasks | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa4/process-with-deployment-form | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa4/process-with-http-form | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa4/process-with-invalid-form | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa5/call-activities-with-references | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| webapps/assembly/src/main/runtime/develop/resources/pa5/failing-process | yes | EQUIVALENT | - | yes | - |
| webapps/assembly/src/main/runtime/develop/resources/pa5/parallel-user-tasks | yes | EQUIVALENT | - | yes | - |
| webapps/frontend/ui/common/tests/resources/4-failed-service-tasks | no | INVALID_INPUT | - | - | - |
| webapps/frontend/ui/common/tests/resources/7-failed-service-tasks | no | INVALID_INPUT | - | - | - |
| webapps/frontend/ui/common/tests/resources/failed-external-task | yes | EQUIVALENT | - | yes | - |
| webapps/frontend/ui/common/tests/resources/failing-process | yes | EQUIVALENT | - | yes | - |
| webapps/frontend/ui/common/tests/resources/invoice | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways | yes | - |
| webapps/frontend/ui/common/tests/resources/invoice-deployment-binding | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways | yes | - |
| webapps/frontend/ui/common/tests/resources/invoice-prevent | yes | EQUIVALENT | - | yes | - |
| webapps/frontend/ui/common/tests/resources/mi-incident | yes | EQUIVALENT | - | yes | - |
| webapps/frontend/ui/common/tests/resources/parallel-user-tasks | yes | EQUIVALENT | - | yes | - |
| webapps/frontend/ui/common/tests/resources/process-with-sub-process | no | INVALID_INPUT | - | - | - |
| webapps/frontend/ui/common/tests/resources/suspension-process | yes | EQUIVALENT | - | yes | - |
| webapps/frontend/ui/common/tests/resources/user-tasks | yes | EQUIVALENT | - | yes | - |

## camunda-examples (54)

| Category | Count |
| --- | ---: |
| EQUIVALENT | 44 |
| EQUIVALENT_BY_EXCEPTION | 4 |
| DIVERGENT | 3 |
| OUT_OF_SCOPE | 3 |
| TOOL_ERROR | 0 |
| INVALID_INPUT | 0 |
| Total | 54 |

| Exception | Count |
| --- | ---: |
| (ii) gateway-names | 3 |
| (iii) pass-through-gateways | 3 |
| (v) expression-parse-trees | 1 |
| (vi) default-history-time-to-live | 0 |
| (vii) implicit-end | 0 |
| (viii) uncontrolled-flow | 0 |
| (ix) unconditioned-last-route | 0 |
| (x) nested-forks | 0 |
| (viii) uncontrolled-flow, engine error at the inserted gateway | 0 |

| Divergence | Count |
| --- | ---: |
| DIVERGENT, every difference has a warning | 3 |
| DIVERGENT, some difference has no warning | 0 |

| Refusal | Count | Models |
| --- | ---: | --- |
| UnsupportedCallActivityError: it names 'operaton:calledElementTenantId="${ calledElementTenantIdProvider.resolveTenantId(execution) }"' | 1 | multi-tenancy/tenant-identifier-shared-definitions/src/main/resources/processes/default/mainProcess |
| UnsupportedExtensionFormError: the 'operaton:script' in an 'operaton:executionListener' names an external resource ('org/camunda/bpm/example/xsltexample/readXmlFile.groovy') | 1 | scripttask/xslt-scripttask/src/main/resources/xslt-example |
| UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: an 'operaton:connector' element | 1 | servicetask/rest-service/src/main/resources/invokeRestService |

| Divergence kind | Count | Examples |
| --- | ---: | --- |
| exclusiveGateway.routeOrder | 3 | spring-boot-starter/example-twitter/src/main/resources/TwitterDemoProcess, testing/assert/job-announcement-publication-process/src/test/resources/camunda-testing-job-announcement, testing/assert/job-announcement-publication-process/src/test/resources/camunda-testing-job-announcement-publication |
| sequenceFlow.conditionExpression | 3 | spring-boot-starter/example-twitter/src/main/resources/TwitterDemoProcess, testing/assert/job-announcement-publication-process/src/test/resources/camunda-testing-job-announcement, testing/assert/job-announcement-publication-process/src/test/resources/camunda-testing-job-announcement-publication |

| Model | Deploys as written | Category | Exceptions | Rebuild deploys | Construct or step |
| --- | --- | --- | --- | --- | --- |
| bpmn-model-api/parse-bpmn/src/test/resources/process | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (v) expression-parse-trees | yes | - |
| clients/java/order-handling/order-handling | yes | EQUIVALENT | - | yes | - |
| deployment/ejb-pa-jakarta/src/main/resources/EjbExpressionResolvingTest.testResolveBean | yes | EQUIVALENT | - | yes | - |
| deployment/embedded-spring-rest/src/main/resources/loanApproval | yes | EQUIVALENT | - | yes | - |
| deployment/servlet-pa/src/main/resources/exampleProcess | yes | EQUIVALENT | - | yes | - |
| deployment/spring-servlet-pa-tomcat/src/main/resources/SpringExpressionResolvingTest.testResolveBean | yes | EQUIVALENT | - | yes | - |
| deployment/spring-servlet-pa-tomcat/src/main/resources/SpringExpressionResolvingTest.testResolveBeanFromJobExecutor | yes | EQUIVALENT | - | yes | - |
| deployment/spring-servlet-pa-wildfly/src/main/resources/SpringExpressionResolvingTest.testResolveBean | yes | EQUIVALENT | - | yes | - |
| deployment/spring-servlet-pa-wildfly/src/main/resources/SpringExpressionResolvingTest.testResolveBeanFromJobExecutor | yes | EQUIVALENT | - | yes | - |
| migration/migrate-on-deployment/src/main/resources/exampleProcess | yes | EQUIVALENT | - | yes | - |
| multi-tenancy/schema-isolation/src/main/resources/processes/tenant1/tenant1_process | yes | EQUIVALENT | - | yes | - |
| multi-tenancy/schema-isolation/src/main/resources/processes/tenant2/tenant2_process | yes | EQUIVALENT | - | yes | - |
| multi-tenancy/tenant-identifier-embedded/src/main/resources/processes/tenant1/tenant1_process | yes | EQUIVALENT | - | yes | - |
| multi-tenancy/tenant-identifier-embedded/src/main/resources/processes/tenant2/tenant2_process | yes | EQUIVALENT | - | yes | - |
| multi-tenancy/tenant-identifier-shared-definitions/src/main/resources/processes/default/mainProcess | yes | OUT_OF_SCOPE | - | - | UnsupportedCallActivityError |
| multi-tenancy/tenant-identifier-shared-definitions/src/main/resources/processes/default/subProcess | yes | EQUIVALENT | - | yes | - |
| multi-tenancy/tenant-identifier-shared-definitions/src/main/resources/processes/tenant2/subProcess | yes | EQUIVALENT | - | yes | - |
| multi-tenancy/tenant-identifier-shared/src/main/resources/processes/tenant1/tenant1_process | yes | EQUIVALENT | - | yes | - |
| multi-tenancy/tenant-identifier-shared/src/main/resources/processes/tenant2/tenant2_process | yes | EQUIVALENT | - | yes | - |
| process-engine-plugin/bpmn-parse-listener/src/main/resources/bpmnParseListener | yes | EQUIVALENT | - | yes | - |
| process-engine-plugin/bpmn-parse-listener/src/main/resources/bpmnParseListenerOnUserTask | yes | EQUIVALENT | - | yes | - |
| process-engine-plugin/custom-history-level/src/main/resources/process | yes | EQUIVALENT | - | yes | - |
| process-engine-plugin/custom-history-level/src/main/resources/process-history-activity | yes | EQUIVALENT | - | yes | - |
| process-engine-plugin/custom-history-level/src/main/resources/process-history-custom-variable | yes | EQUIVALENT | - | yes | - |
| process-engine-plugin/custom-history-level/src/main/resources/process-history-full | yes | EQUIVALENT | - | yes | - |
| process-engine-plugin/custom-history-level/src/main/resources/process-history-none | yes | EQUIVALENT | - | yes | - |
| process-engine-plugin/failed-job-retry-profile/src/main/resources/retry-example | yes | EQUIVALENT | - | yes | - |
| process-engine-plugin/handling-jpa-variables/src/test/resources/process | yes | EQUIVALENT | - | yes | - |
| quarkus-extension/datasource-example/src/main/resources/bpmn/process | yes | EQUIVALENT | - | yes | - |
| quarkus-extension/spin-plugin-example/src/main/resources/process | yes | EQUIVALENT | - | yes | - |
| scripttask/xslt-scripttask/src/main/resources/xslt-example | yes | OUT_OF_SCOPE | - | - | UnsupportedExtensionFormError |
| servicetask/rest-service/src/main/resources/invokeRestService | yes | OUT_OF_SCOPE | - | - | UnsupportedServiceTaskFormError |
| servicetask/service-invocation-asynchronous/src/main/resources/asynchronousServiceInvocation | yes | EQUIVALENT | - | yes | - |
| servicetask/service-invocation-synchronous/src/main/resources/synchronousServiceInvocation | yes | EQUIVALENT | - | yes | - |
| spin/dataformat-configuration-global/src/main/resources/testProcess | yes | EQUIVALENT | - | yes | - |
| spin/dataformat-configuration-in-process-application/src/main/resources/testProcess | yes | EQUIVALENT | - | yes | - |
| spring-boot-starter/example-simple/src/main/resources/bpmn/sample | yes | EQUIVALENT | - | yes | - |
| spring-boot-starter/example-twitter/src/main/resources/TwitterDemoProcess | yes | DIVERGENT | - | yes | - |
| spring-boot-starter/example-web/src/main/resources/bpmn/sample | yes | EQUIVALENT | - | yes | - |
| spring-boot-starter/example-webapp-ee/src/main/resources/bpmn/sample | yes | EQUIVALENT | - | yes | - |
| spring-boot-starter/example-webapp/src/main/resources/bpmn/sample | yes | EQUIVALENT | - | yes | - |
| spring-boot-starter/external-task-client/loan-granting-spring-boot-webapp/src/main/resources/bpmn/loan-granting | yes | EQUIVALENT_BY_EXCEPTION | (iii) pass-through-gateways | yes | - |
| startevent/message-start/src/main/resources/instantiating_process | yes | EQUIVALENT | - | yes | - |
| startevent/message-start/src/main/resources/message_start_process | yes | EQUIVALENT | - | yes | - |
| testing/assert/job-announcement-publication-process/src/test/resources/camunda-testing-job-announcement | yes | DIVERGENT | - | yes | - |
| testing/assert/job-announcement-publication-process/src/test/resources/camunda-testing-job-announcement-publication | yes | DIVERGENT | - | yes | - |
| testing/junit5/camunda-bpm-junit-assert/src/test/resources/testProcess | yes | EQUIVALENT | - | yes | - |
| testing/junit5/camunda-bpm-junit-use-engine/src/test/resources/testProcess | yes | EQUIVALENT | - | yes | - |
| usertask/task-camunda-forms/src/main/resources/invoiceApproval | yes | EQUIVALENT | - | yes | - |
| usertask/task-form-embedded-bpmn-events/src/main/resources/invoicePayment | yes | EQUIVALENT | - | yes | - |
| usertask/task-form-embedded-json-variables/src/main/resources/process | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways | yes | - |
| usertask/task-form-embedded-react/src/main/resources/react-example | yes | EQUIVALENT_BY_EXCEPTION | (ii) gateway-names, (iii) pass-through-gateways | yes | - |
| usertask/task-form-embedded/src/main/resources/loanApproval | yes | EQUIVALENT | - | yes | - |
| wildfly/jackson-annotations/src/main/resources/waitingState | yes | EQUIVALENT | - | yes | - |

