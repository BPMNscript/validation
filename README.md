<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BPMNscript/.github/main/assets/logo-mark-on-dark.svg">
  <img alt="BPMNscript" src="https://raw.githubusercontent.com/BPMNscript/.github/main/assets/logo-mark-on-light.svg" height="64">
</picture>

# BPMNscript evaluation

Measures whether BPMN 2.0 models survive a round trip through [BPMNscript](https://github.com/BPMNscript/bpmnscript).

```mermaid
flowchart LR
    ORIG["original .bpmn"] -- "bpmns parse" --> SRC[".bpmnscript"]
    SRC -- "bpmns build" --> REB["rebuilt .bpmn"]
    ORIG & REB --> CMP["compare models<br/>(documented tolerances)"]
    ORIG & REB --> DEP["Operaton deploys both"]
```

The verdict is a model comparison up to [documented tolerances](docs/method.md#tolerances).
Operaton deploys both models and never runs them.
The generated stage compiles fuzz-generated programs to the original `.bpmn` and skips the engine.

## Results

Measured at BPMNscript v0.3.0, the commit pinned in `tool.json`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/pass-rates-dark.svg">
  <img alt="Pass rates at BPMNscript v0.3.0: real-world corpus 5,630 of 5,946 (94.7 %), engine repositories and examples 2,420 of 2,475 (97.8 %), generated programs 5,985 of 5,988 (99.9 %)" src="docs/images/pass-rates-light.svg">
</picture>

| Stage                                      | Input                                                                                                  | Result                                                                    |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| [`generated`](results/generated/report.md) | fuzz-generated programs, seeds 1 to 2000, in three statement orderings                                 | 5,985 of 5,988 programs pass (99.9 %)                                     |
| [`purposive`](results/purposive/report.md) | BPMNscript examples and golden files, the Operaton and Camunda 7 repositories                          | 2,420 of 2,475 models pass (97.8 %), summed over six sets                 |
| [`miwg`](results/miwg/report.md)           | the MIWG reference models                                                                              | 2 of 22 pass (9.1 %), and BPMNscript refuses the other 20 as out of scope |
| [`corpus`](results/corpus/report.md)       | GitHub files with Camunda or Operaton attributes that deploy ([sampling](docs/method.md#mined-corpus)) | 5,630 of 5,946 distinct files pass (94.7 %)                               |
| [`notation`](results/notation/report.md)   | the 35 BPMNscript examples, non-whitespace characters                                                  | median XML to source ratio 6.68, and every program is shorter             |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/notation-dark.svg">
  <img alt="35 example programs: 20,064 characters of BPMNscript against 128,848 characters of BPMN XML, median ratio 6.68" src="docs/images/notation-light.svg">
</picture>

[docs/method.md](docs/method.md) defines every category, tolerance and filter, and three [analyses](docs/method.md#analyses) look closer at these results.

## Running it

Requires Git, Docker, and Node.js 24.15 or newer, except 25.
The `purposive`, `miwg` and `corpus` stages deploy to Operaton in Docker.

```sh
npm ci
npm run tool                               # clone and build BPMNscript at the pinned commit
npm run stage -- miwg                      # run one stage
npm run stage -- generated --seeds 1-200   # a quick subset of the generated stage
npm run acquire                            # corpus files first; hours, resumes, uses GITHUB_TOKEN
npm run stage -- corpus
```

Each stage writes to `results/<stage>/`, or to `--out <dir>`.

### Measuring a local checkout

Build another BPMNscript checkout (`npm ci` and `npm run build` there) and pass it with `--tool`:

```sh
npm run stage -- notation --tool ../bpmnscript --out /tmp/notation-local
npm run analysis -- conditions --tool ../bpmnscript --out /tmp/conditions-local
```

`--out` is required and refuses a directory under `results/`, so the committed results always come from the pin.
[docs/method.md](docs/method.md#results) says how `run.json` records the checkout.

## Contributing

To contribute, please first read the [contributing guide](https://github.com/BPMNscript/.github/blob/main/CONTRIBUTING.md) of the BPMNscript organization.
Please open bugs and feature requests as issues, and ask questions in [Discussions](https://github.com/BPMNscript/bpmnscript/discussions).
Pull requests are welcome.
This repository has no contributing guide of its own, so its specifics are these checks, which should pass before you open a pull request:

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
