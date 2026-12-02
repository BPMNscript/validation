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

The stage sends the model through the BPMNscript CLI and compares the original with the rebuild using the comparison helper that ships with BPMNscript (`tests/helpers/model-equivalence.ts`).
A file with several processes is compared process by process with the helper's `compareDocuments`, which pairs each original process with the rebuilt process of the same id.
The file's level is the worst level over its pairs, and a process missing from either side makes the file differ.
The helper reports facts, and `src/classify.ts` turns them into exactly one category per row:

- `EQUIVALENT`: Operaton runs the rebuild exactly as the original, and nothing it exposes differs except identifiers the tool generates.
- `EQUIVALENT_BY_EXCEPTION`: the token flow is the same, but something the engine can observe differs, such as an added or removed gateway in the history, a name or an engine setting. A named tolerance covers it, and the row names which.
- `DIVERGENT`: the models still differ after every tolerance, or they match but the import dropped something Operaton reads (see Pass rate).
- `OUT_OF_SCOPE`: BPMNscript refused the model and named the construct it can't express.
- `TOOL_ERROR`: the CLI crashed, timed out, or wrote something it couldn't read back, or the models match but the rebuild does not deploy (step `deploy`).
- `INVALID_INPUT`: the input isn't part of the population, for example an original Operaton refuses to deploy.

The stages marked "Engine" deploy both the original and the rebuild to Operaton, then delete them again.
An original the engine refuses is `INVALID_INPUT`, and whether the rebuild deploys is recorded beside the category.
A rebuild deploys when the engine accepts it and it yields at least as many process definitions as the original, so a rebuild that loses an executable process does not deploy.
The `miwg` stage records the original's deployment without making it a gate, because 21 of the 22 reference models deploy no process definition as published.
Operaton reads the file behind a script's `classpath://` or `deployment://` path only when the script first runs, so the original and the rebuild deploy without it.
Any engine error other than a refusal of the document stops the stage.

## Pass rate

Every round-trip report states one rate over the rows outside `INVALID_INPUT`: the share of rows that are `EQUIVALENT` or `EQUIVALENT_BY_EXCEPTION`.
A row in either category also dropped nothing Operaton reads.
The importer marks each warning that reports a drop of content the engine reads when it deploys or runs the original, and `engineReadDrops` counts them per row.
Content the engine reads is what Operaton's `BpmnParse` reads on deployment or its runtime reads when the process runs.
The importer leaves dropped labels and documentation unmarked, and marks a dropped `operaton:properties` block only on a step bound with `operaton:type="external"`, the one place `BpmnParse` reads it.
The count covers exactly the drops the importer marks this way.

The rate includes tolerance (vi): the rebuild sets `historyTimeToLive` to `P30D` on a process that sets none.
The engine runs with `enforceHistoryTimeToLive` off (see Pins), so it deploys the original either way.

The corpus report gives the rate for every frame copy, every distinct file and every structural group.
The rate over distinct files (SHA-1) is the headline figure, since the rate over copies (raw) counts a file once for every repository that copied it.

## Tolerances

|        | Tolerance                    | The rebuild may differ by                                                                                             |
| ------ | ---------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| (i)    | synthesized ids              | ids the compiler mints (bookkeeping)                                                                                  |
| (ii)   | gateway names                | a gateway's label                                                                                                     |
| (iii)  | pass-through gateways        | a gateway with one way in and one way out                                                                             |
| (iv)   | element order                | the order elements are listed in (bookkeeping)                                                                        |
| (v)    | expression parse trees       | an expression rewritten to an equivalent form, such as `#{...}` written back as `${...}` (bookkeeping)                |
| (vi)   | default history time to live | `P30D` where the original sets none                                                                                   |
| (vii)  | implicit end                 | an unnamed end event after a step with no outgoing flow                                                               |
| (viii) | uncontrolled flow            | an explicit gateway where flows entered or left a step directly, unless the step's own scope evaluates the conditions |
| (ix)   | unconditioned last route     | the last route of an exclusive split marked as the default (bookkeeping)                                              |
| (x)    | nested forks                 | one flat parallel fork instead of two nested ones                                                                     |
| (xi)   | dangling error reference     | a declared `bpmn:error` without a message whose code equals an `errorRef` that resolved to no root (bookkeeping)      |
| (xii)  | derived name                 | the name the compiler derives from the id on a process or activity the original leaves unnamed                        |

Bookkeeping never makes a row an exception.
Besides (i) and (iv), three tolerances are bookkeeping because each only equates spellings that Operaton executes identically, with nothing observable differing.
(v) compares JUEL expressions by parse tree, so `${}` and `#{}`, `a and b` and `a && b`, and spacing do not matter.
(ix) treats the trailing unconditioned flow of an exclusive gateway as its default, which Operaton selects the same way and with the same history.
(xi) declares a `bpmn:error` for an `errorRef` that resolves to nothing, and Operaton already uses the reference text as the error code.
A `DIVERGENT` row falls on exactly one of three lines of the report: every remaining difference is on an element with a warning, some difference is on an element without one, or the row carries a warning that is not matched to elements (a generated program records only whether its import or print warned).
(viii) does not apply when Operaton runs the step as its own scope and the inserted fork carries a condition.
The helper's `evaluatesInOwnScope` lists every such case, for example input or output parameters, an end listener, a loop, a boundary event, a sub-process or a call activity.
It also does not apply, again only for a fork that carries a condition, to a script task or an expression service task when the process has an error event sub-process or an error boundary event anywhere, because those steps call the next flow inside their error propagation and a condition that throws then reaches the catcher.
A run where no condition holds fails with an error naming the inserted gateway instead of the step, and the reports count those rows on their own line.
That line covers a step that leaves through two or more flows, all conditioned, and no default, since a single conditioned flow gets no gateway.
The stage runner refuses to start when this list and the helper's list disagree.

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

- `tool.json`: the BPMNscript commit and tag.
  The tag is null for an untagged commit.
  `npm run tool` clones from `BPMNSCRIPT_REPO` when it is set, else from a `bpmnscript` checkout beside this repository's main working tree when that holds the pinned commit, else from `repo`.
- `engine/Dockerfile`: the Operaton image by digest, plus the three mail libraries it needs, with checksums.
- `src/fetch.ts`: the commits of the MIWG suite and the Operaton and Camunda 7 repositories.
- `src/frame.ts`: the corpus frame by DOI and checksum.

The engine runs with `enforceHistoryTimeToLive` and the job executor switched off, so a model without a history time to live still deploys and no timer fires during a check.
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

Two runs on the same pins write the same `results.jsonl`, byte for byte.
The only exception is a timeout on a heavily loaded machine, which turns a slow row into `TOOL_ERROR`.

## License

Apache 2.0, see [LICENSE](LICENSE).
