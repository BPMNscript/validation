<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BPMNscript/.github/main/assets/logo-mark-on-dark.svg">
  <img alt="BPMNscript" src="https://raw.githubusercontent.com/BPMNscript/.github/main/assets/logo-mark-on-light.svg" height="64">
</picture>

# BPMNscript evaluation

Measures whether BPMN 2.0 models survive a round trip through [BPMNscript](https://github.com/BPMNscript/bpmnscript).
For each model, the harness imports the XML, prints it as a BPMNscript program, compiles that program back to XML and compares the two models, allowing only the differences that [docs/method.md](docs/method.md#tolerances) argues Operaton executes the same way.
Where the stage uses an engine, Operaton also deploys both, and a rebuild that does not deploy fails.

## Results

The committed results are measured at BPMNscript v0.3.0, the commit pinned in `tool.json`.
A model passes when its rebuild is equivalent for Operaton and the import dropped nothing Operaton reads.
Two filters keep a model out of the rate: the input lies outside the population (for example, Operaton refuses to deploy the original), or the original contains an element Operaton fails on whenever a run reaches it.
[docs/method.md](docs/method.md) defines every category, tolerance and filter.

| Stage                                      | Input                                                                                                                                       | Result                                                                    |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| [`generated`](results/generated/report.md) | programs from the BPMNscript fuzz generator, seeds 1 to 2000, in three statement orderings                                                  | 5,985 of 5,988 programs pass (99.9 %)                                     |
| [`purposive`](results/purposive/report.md) | the BPMNscript examples and golden files, and every BPMN file of the Operaton repository and the Camunda 7 examples repository, in six sets | 2,420 of 2,475 models pass (97.8 %), summed over the six sets             |
| [`miwg`](results/miwg/report.md)           | the MIWG reference models                                                                                                                   | 2 of 22 pass (9.1 %), and BPMNscript refuses the other 20 as out of scope |
| [`corpus`](results/corpus/report.md)       | BPMN files mined from GitHub that use Camunda or Operaton attributes and deploy ([sampling](docs/method.md#mined-corpus))                   | 5,630 of 5,946 distinct files pass (94.7 %)                               |
| [`notation`](results/notation/report.md)   | the 35 BPMNscript examples, counting non-whitespace characters of each program and of its XML                                               | median XML to source ratio 6.68, and every program is shorter             |

The notation stage counts the XML without the diagram and the collaboration.
Three [analyses](docs/method.md#analyses) in `results/analyses/` look closer at these results.

## Running it

Requires Git, Docker, and Node.js 24.15 or newer, except 25.
The `purposive`, `miwg` and `corpus` stages deploy to Operaton in Docker.

```sh
npm ci
npm run tool            # clone and build BPMNscript at the pinned commit
npm run stage -- miwg   # run one stage
```

Each stage writes to `results/<stage>/`, or to `--out <dir>`.
`npm run stage -- generated --seeds 1-200` runs a quick subset of the generated stage.

The corpus needs its files fetched first.
This can take several hours because of GitHub rate limits, and the files are stored in `.cache/corpus/`:

```sh
npm run acquire           # resumes where it stopped; GITHUB_TOKEN is used if set
npm run stage -- corpus
```

### Measuring a local checkout

To measure any other BPMNscript checkout, build it (`npm ci` and `npm run build` there) and pass it with `--tool`:

```sh
npm run stage -- notation --tool ../bpmnscript --out /tmp/notation-local
npm run analysis -- conditions --tool ../bpmnscript --out /tmp/conditions-local
```

The run reads that checkout instead of `.tool/bpmnscript` and skips the clone, build and pin checks.
`--out` is required and a directory under `results/` is refused, so the committed results always come from the pin.
`run.json` and the `BPMNscript:` line of `report.md` give the checkout's path and commit, its exact tag if it has one, and `dirty` when it has uncommitted changes.

## Contributing

The [contributing guide](https://github.com/BPMNscript/.github/blob/main/CONTRIBUTING.md) of the BPMNscript organization covers issues and pull requests.
Run these checks before opening a pull request:

```sh
npm test
npm run test:e2e
npm run typecheck
npm run format:check
```

## Origin

BPMNscript started as the bachelor thesis "A Domain-Specific Language for Business Process Model and Notation" at the University of Hamburg, supervised by Dr. Oliver Kopp.

## License

Apache 2.0, see [LICENSE](LICENSE).
