# BPMNscript evaluation

Measures whether BPMN 2.0 models survive a round trip through [BPMNscript](https://github.com/BPMNscript/bpmnscript): import the XML, print it as a script, compile the script back to XML, and compare the two models.
This repository is used for all evaluation processes in the Bachelor Thesis BPMNscript is built for, with all results stored in `results/<stage>/report.md`.

## Running it

Requires Node.js 22.18 or newer, Git, and Docker.

```sh
npm ci
npm run tool            # clone and build BPMNscript at the pinned commit
npm run stage -- miwg   # run one stage
```

There are five stages:

| Stage       | Input                                                                                                                                         | Engine |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `generated` | programs from the BPMNscript fuzz generator, seeds 1 to 2000, in three statement orderings (`--seeds 1-200` for a quick run)                  | no     |
| `purposive` | the BPMNscript examples and golden files, and every BPMN file of the Operaton and Camunda 7 repositories, each source reported as its own set | yes    |
| `miwg`      | the MIWG reference models                                                                                                                     | yes    |
| `corpus`    | BPMN files mined from GitHub (see below)                                                                                                      | yes    |
| `notation`  | the BPMNscript examples, counting non-whitespace characters of each program and of its XML without the diagram and the collaboration          | no     |

Each stage writes to `results/<stage>/`, or to `--out <dir>`.

### Measuring a local checkout

The committed `results/` are measured at the commit pinned in `tool.json`.
To measure the progress of any other BPMNscript checkout, build it (`npm ci` and `npm run build` there) and pass it with `--tool`:

```sh
npm run stage -- notation --tool ../bpmnscript --out /tmp/notation-local
npm run analysis -- conditions --tool ../bpmnscript --out /tmp/conditions-local
```

The run reads that checkout instead of `.tool/bpmnscript` and skips the clone, build and pin checks.
`--out` is required and a directory under `results/` is refused.
The committed results therefore always come from the pin.
`run.json` and the `BPMNscript:` line of `report.md` give the checkout's path and commit, its exact tag if it has one, and `dirty` when it has uncommitted changes.

The corpus needs its files fetched first.
This can take multiple hours due to github rate limits and results are stored in `.cache/corpus/`:

```sh
npm run acquire           # resumes where it stopped; GITHUB_TOKEN is used if set
npm run stage -- corpus
```

Tests:

```sh
npm test
npm run test:e2e
npm run typecheck
```

## Measuring a model

Two filters run before the round trip.
A row either one catches is out of scope for the evaluation and outside every rate (see Pass rate):

- `INVALID_INPUT`: the input isn't part of the population, for example an original Operaton refuses to deploy.
- `ALWAYS_FAILS`: the original deploys, but contains an element Operaton fails on whenever a run reaches it, such as a route condition Operaton reads as text or a delegate expression that evaluates to text.
  The importer refuses such a model, so it is never printed or compared.
  A run that avoids the element can complete, but the round trip of a model with an element Operaton cannot run says nothing about the tool, so the row counts as neither equivalent nor divergent.
  Each shape has engine evidence that no run gets past the element, and a shape whose failure depends on data, classpath or the API used does not qualify.
  The row's message is "<element> fails whenever a run reaches it (<shape>)", and every stage report counts the rows per shape.
  The importer refuses in document order, so a model refused earlier for another construct stays `OUT_OF_SCOPE`.

Every other model goes through the BPMNscript CLI, and the stage compares the original with the rebuild using the comparison helper that ships with BPMNscript (`tests/helpers/model-equivalence.ts`).
A file with several processes is compared process by process with the helper's `compareDocuments`, which pairs each original process with the rebuilt process of the same id.
The file's level is the worst level over its pairs, and a process missing from either side makes the file differ.
The helper reports facts, and `src/classify.ts` turns them into exactly one category per row:

- `EQUIVALENT`: Operaton runs the rebuild the same way as the original, and the two differ only by the bookkeeping tolerances (i), (iv), (v), (viii) and (x) (see Tolerances).
  The model API shows two of them: (viii) can add a `default` attribute and (x) a `bpmn:error` declaration.
- `EQUIVALENT_BY_EXCEPTION`: the comparison needs at least one exception tolerance, and the row names which.
  An ordinary run takes the same steps, but the history, a name, the element an engine error names, or a run changed by process instance modification can differ, as each tolerance states.
- `DIVERGENT`: the models still differ after every tolerance, or they match but the import dropped something Operaton reads (see Pass rate).
- `OUT_OF_SCOPE`: BPMNscript refused the model and named the construct it can't express.
- `TOOL_ERROR`: the CLI crashed, timed out, or wrote something it couldn't read back, or the models match but the rebuild does not deploy (step `deploy`).

The stages marked "Engine" deploy both the original and the rebuild to Operaton, then delete them again.
An original the engine refuses is `INVALID_INPUT` even if it also contains an element Operaton fails on whenever a run reaches it, and whether the rebuild deploys is recorded beside the category.
A rebuild deploys when the engine accepts it and it yields at least as many process definitions as the original, so a rebuild that loses an executable process does not deploy.
The `miwg` stage records the original's deployment without making it a gate, because 21 of the 22 reference models deploy no process definition as published.
Operaton reads the file behind a script's `classpath://` or `deployment://` path only when the script first runs, so the original and the rebuild deploy without it.
Any engine error other than a refusal of the document stops the stage.

## Pass rate

Every round-trip report states one rate over the rows that pass both filters (every row outside `INVALID_INPUT` and `ALWAYS_FAILS`): the share of rows that are `EQUIVALENT` or `EQUIVALENT_BY_EXCEPTION`.
A row in either category also dropped nothing Operaton reads.
The importer marks each warning that reports a drop of content the engine reads when it deploys or runs the original, and `engineReadDrops` counts them per row.
Content the engine reads is what Operaton's `BpmnParse` reads on deployment or its runtime reads when the process runs.
The importer leaves dropped labels and documentation unmarked, and marks a dropped `operaton:properties` block only on a step bound with `operaton:type="external"`, the one place `BpmnParse` reads it.
The count covers exactly the drops the importer marks this way.

The corpus report gives the rate for every frame copy, every distinct file and every structural group.
The rate over distinct files (SHA-1) is the headline figure, since the rate over copies (raw) counts a file once for every repository that copied it.

## Tolerances

|        | Tolerance                   | The rebuild may differ by                                                                                                                           |
| ------ | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| (i)    | synthesized ids             | ids the compiler mints (bookkeeping)                                                                                                                |
| (ii)   | gateway names               | the label of a gateway the rebuild leaves out under (iii), (vii) or (ix), and the documentation of any gateway                                      |
| (iii)  | pass-through gateways       | a gateway with one way in and one way out, and an exclusive gateway the print adds behind another one's default                                     |
| (iv)   | element order               | the order elements are listed in (bookkeeping)                                                                                                      |
| (v)    | expression parse trees      | an expression rewritten to an equivalent form, such as `#{...}` written back as `${...}` (bookkeeping)                                              |
| (vi)   | implicit end                | an unnamed end event after a step with no outgoing flow                                                                                             |
| (vii)  | uncontrolled flow           | an explicit gateway where flows entered or left a step directly, unless the step's own scope evaluates the conditions                               |
| (viii) | unconditioned last route    | the last route of an exclusive split marked as the default, and routes that never run left out (bookkeeping)                                        |
| (ix)   | nested forks                | one flat parallel fork instead of two nested ones                                                                                                   |
| (x)    | dangling error reference    | a declared `bpmn:error` without a message whose code equals an `errorRef` that resolved to no root (bookkeeping)                                    |
| (xi)   | derived name                | the name the compiler derives from the id on a process or activity the original leaves unnamed                                                      |
| (xii)  | unreachable                 | unreachable elements, left out on both sides unless they flow into a parallel or inclusive gateway                                                  |
| (xiii) | single-token inclusive join | an inclusive gateway with one unconditioned outgoing flow, in a container where no two tokens can be live at once, compared as an exclusive gateway |

Bookkeeping never makes a row an exception.
The comparison reports tolerances in groups of which any one suffices, so a group that holds a bookkeeping tolerance is covered by it and counts no exception.
Only a group made of exceptions alone counts.
Besides (i) and (iv), (v), (viii) and (x) are bookkeeping, because each equates spellings that Operaton executes identically.
Conditions on flows out of parallel and event-based gateways and whitespace in documentation are not compared, since Operaton never reads them.
The stage runner refuses to start when this table and the helper's list of normalizations disagree.

(ii) accepts the missing documentation text of a gateway because Operaton stores it and never reads it during a run.

(iii) also merges an exclusive gateway behind another one's default into it when the two select the same flow: the outer routes are tried first and the inner ones after, in one gateway.
What differs is one gateway activity less in the history.

(v) compares JUEL expressions by parse tree, so `${}` and `#{}`, `a and b` and `a && b`, and spacing do not matter.
It also equates condition text with surrounding whitespace, since Operaton trims it, a route condition that is the constant `true`, and an integer loop cardinality written with or without `${}`.

The print keeps two shapes as written, so neither (vi) nor (vii) applies to them: a path the original ends without an end event, and conditions on a step's flows.

(vii) also folds a split with a single route, an exclusive gateway with one conditioned route and a default or an inclusive one with one conditioned route, into the step in front of it, under the restrictions that keep the conditions in the same scope.
The helper's `evaluatesInOwnScope` lists the steps Operaton runs as their own scope, for example with input or output parameters, an end listener, a loop, a boundary event, a sub-process or a call activity.
The gateway also stays behind a script task, an expression service task or a connector when the process catches errors anywhere, because those steps take the next flow inside their error propagation and a condition that throws then reaches the catcher.
What differs is one gateway activity less in the history, and when an inclusive split's only condition is false, the engine error names the step instead of the gateway.

(viii) treats the trailing unconditioned flow of an exclusive gateway as its default, which Operaton selects the same way and with the same history.
It also covers the routes after the first unconditioned route of an exclusive split, which never run, and a default that is a node's only flow, which behaves as a plain flow.
A route that never runs stays when it leads into a parallel gateway, or into an inclusive gateway whose firing it changes (a second token can arrive there, or it is a step's only way there).
A parallel gateway waits for as many tokens as it has incoming flows (`ParallelGatewayActivityBehavior`), and dropping one would let the join fire early.
An inclusive gateway waits for every token that can still arrive (`InclusiveGatewayActivityBehavior.activatesGateway`).

(x) declares a `bpmn:error` for an `errorRef` that resolves to nothing, and Operaton already uses the reference text as the error code.

(xii) leaves out every unreachable element together with its flows.
An element is reachable from a start event, an event sub-process, a boundary event of a reachable host, a link catch named by a reachable link throw, or the compensation handler of a reachable compensation boundary.
An unreachable element that flows into a parallel or inclusive gateway stays, for the reason given under (viii).
It is an exception because process instance modification can still start such an element in the original, and the rebuild then lacks it.

(xiii) compares an inclusive gateway with one unconditioned outgoing flow as an exclusive gateway, in a container where no two tokens can ever be live at once.
Operaton fires `InclusiveGatewayActivityBehavior.activatesGateway` at once when the scope has one leaf execution, and the rebuild can only spell an exclusive merge.
It is an exception because process instance modification can add a second token, which the original's inclusive join would wait for and the exclusive merge would not.

## Mined corpus

The sampling frame is the link list of Türker et al. on Zenodo, which names each file by repository, branch, path and SHA-1, but doesn't ship the files.
`npm run acquire` fetches each file from its branch's current head and records whether it is still `intact`, `changed`, `missing` or `unavailable`.
A repository or file only counts as gone when github.com confirms it, and any other failure stops the acquisition.
The result is a manifest in `corpus/tuerker/`.
Only the manifest is committed, since each file keeps the licence of the repository it came from.
With the manifest in place, `npm run acquire` fetches exactly those files again from the recorded commits.

The stage keeps intact files that use Camunda or Operaton attributes and that Operaton deploys as written (`src/screen.ts`).
The report counts them at three levels: every frame copy, every distinct file, and every group of files the helper calls structurally the same.

## Analyses

Three analyses look closer at results the stages recorded.
Each writes `results/analyses/<name>/` and leaves the stages and their results untouched.

```sh
npm run analysis -- bpmnspector   # or conditions, printed-source
npm run analysis -- conditions --out <dir>
```

| Analysis         | Measures                                                                                                        |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| `bpmnspector`    | which golden files and MIWG reference models BPMNspector 1.1.0 accepts, and the rules the others violate        |
| `conditions`     | the cause of each differing condition and route order in the divergent corpus models, and its warnings          |
| `printed-source` | the `goto` statements and unstructured-region markers in the source printed for each model the importer accepts |

`report.md` holds the tables, and `rows.jsonl` one row per model with counts and causes only, since each model keeps the licence of its repository.
`bpmnspector` needs Java and downloads its jars into `.cache/bpmnspector-1.1.0/`, checking their checksums.

## Pins

- `tool.json`: the BPMNscript commit and tag, which every committed result is measured at.
  The tag is null for an untagged commit.
  `npm run tool` clones from `BPMNSCRIPT_REPO` when it is set, else from a `bpmnscript` checkout beside this repository's main working tree when that holds the pinned commit, else from `repo`.
- `engine/Dockerfile`: the Operaton image by digest, plus the three mail libraries it needs, with checksums.
- `src/fetch.ts`: the commits of the MIWG suite and the Operaton and Camunda 7 repositories.
- `src/frame.ts`: the corpus frame by DOI and checksum.

The engine runs with `enforceHistoryTimeToLive` and the job executor switched off, so an original without a history time to live and its rebuild, which keeps the absence, both deploy, and no timer fires during a check.
The image registers Operaton's Connect plug-in, so a step bound by a connector deploys.
It ships no connector implementation such as the HTTP connector, which a check that only deploys does not need.

## Results

Each stage writes three files:

- `results.jsonl`: one row per model, sorted by key.
  Every row whose import succeeded records `engineReadDrops`.
  A round-tripped row of an engine stage records how many process definitions the original deployed in `originalDefinitions`, and how many the rebuild deployed in `rebuildDefinitions` when there is one.
  A `DIVERGENT` row lists what differs in `differenceKinds`, and in `unwarnedDifferences` how many of those differences are on an element without a warning (see `unwarnedDifferences` in `src/roundtrip.ts`).
  A row whose import dropped something Operaton reads lists `dropped what Operaton reads` among its kinds, and that drop always has its warning.
- `run.json`: the pins, the engine settings, and the commit of this repository.
- `report.md`: the tables.
  A `DIVERGENT` row falls on exactly one of three lines of the divergence table: every remaining difference is on an element with a warning, some difference is on an element without one, or the row carries a warning that is not matched to elements (a generated program records only whether its import or print warned).

Two runs on the same pins write the same `results.jsonl`, byte for byte.
The only exception is a timeout on a heavily loaded machine, which turns a slow row into `TOOL_ERROR`.

## License

Apache 2.0, see [LICENSE](LICENSE).
