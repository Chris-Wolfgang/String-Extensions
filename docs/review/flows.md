# Review flow map — String-Extensions

The thorough code review (`claude-sessions/standards/code-review.md`) uses this map. A **file pass** reads every file. A **flow pass** traces each flow below end to end, through every file it crosses, and checks the invariants listed against it. When a reviewer finds a flow that is missing, they add it here in the ledger PR.

The repository ships one package, `Wolfgang.Extensions.String` (`net462;netstandard2.0;net8.0;net10.0`): the static class `StringExtensions` plus the option types `CaseConversionOptions`, `AcronymHandling`, `PunctuationHandling` and `WordBoundaries`. The public methods are grouped into flows by family, not one flow per method. The library is small, so the source, tests and docs form one area.

## Areas

A file belongs to the first area whose pattern it matches.

| # | Area | Paths | Files | Lines (approx.) |
|---|---|---|---|---|
| 1 | library | `src/`, `tests/`, `benchmarks/`, `examples/`, `docs/`, `docfx_project/`, `changelog/`, `assets/`, root `*.md`, `LICENSE` | 98 | 9.1k |
| 2 | ci-build | `.github/`, `scripts/`, `.githooks/`, `.config/`, and the root build and config files (`Directory.Build.*`, `.editorconfig`, `.globalconfig`, `BannedSymbols.txt`, `global.json`, `*.slnx`, `coverlet.runsettings`, `.gitleaks.toml`, `.semgrepignore`, `.gitattributes`, `.gitignore`, `.template-version`) | 67 | 14.9k |

## Invariants

| Id | Name | Meaning |
|---|---|---|
| I1 | null-in-null-out | Every public method accepts a null string: the string-returning methods return null (`[return: NotNullIfNotNull]`), and `SplitWords` returns an empty sequence (ADR 0009, which supersedes ADR 0005). A negative `length` / `totalWidth` throws `ArgumentOutOfRangeException` and a null `options` throws `ArgumentNullException`, both checked before the null-string test. |
| I2 | culture | `ToCamelCase` / `ToKebabCase` / `ToPascalCase` / `ToSnakeCase` use invariant casing on every culture (including tr-TR); `ToTitleCase` alone uses `CultureInfo.CurrentCulture.TextInfo` and says so (ADR 0004). |
| I3 | one-word-splitter | The four identifier conversions share one word-finding routine and differ only in casing and delimiter (ADR 0006). The fast path (`JoinWords` / `WriteWords`) and the options path with default options (`FindWords` → `SplitWordsIterator` → `FormatWords`) give the same words, and `SplitWords` returns exactly those words. Apostrophes do not split a word. |
| I4 | options-contract | Each `CaseConversionOptions` setting (`Boundaries`, `Punctuation`, `Acronyms`) does exactly what its doc says and nothing else. A custom `WordSplitter` replaces word finding; its null and empty words are dropped, and a null return throws `InvalidOperationException` (ADR 0007). |
| I5 | length-and-padding | `Left` / `Right` clamp `length` to the string and return the same instance when nothing is cut. `PadCenter` returns the input unchanged when `totalWidth` is not larger, otherwise puts the extra padding character on the right, and the net8.0+ (`string.Create`) and older (`StringBuilder`) branches give identical output. |
| I6 | buffers-and-allocation | The stack buffer is chosen on the string's length (`LongestStringOnTheStack`), so a long string never goes on the stack, and is sized for the worst case: twice the string, which cannot overflow an `int` because a string holds at most 0x3FFFFFDF characters. Allocation stays within what `ZeroAllocationTests` / `AllocationMeasurements` assert. |
| I7 | tfm-parity | Behaviour is the same on every target framework and OS (`cross-platform-differential.yaml`, snapshot tests). `System.Memory` is referenced only on net462 / netstandard2.0 (ADR 0008), and the `NotNullIfNotNullAttribute` polyfill compiles only where the BCL lacks it. `IsAotCompatible` / `IsTrimmable` are truthful. |
| I8 | api-stability | Every public-surface change is tracked in the `PublicAPI.*.txt` files (opt-in per project, ADR 0002), passes package validation against the baseline, keeps AssemblyVersion pinned at 1.0.0.0 (ADR 0001), and `PACKAGE.md` stays in step with the API (`PackageReadmeTests`). |
| I9 | fail-closed | A CI or release gate that cannot evaluate fails instead of passing. Coverage, mutation, fuzz, snapshot, benchmark and differential gates read real results. |

## Flows

| Id | Flow | Path | Invariants |
|---|---|---|---|
| F1 | Substring and padding | `Left`, `Right`, `PadCenter` (with and without `paddingChar`) in `StringExtensions` → `Substring` / `string.Create` / `StringBuilder` | I1 I5 I6 I7 |
| F2 | Identifier case conversions | `ToCamelCase` / `ToKebabCase` / `ToPascalCase` / `ToSnakeCase` without options → `JoinWords` → `RemoveApostrophes` → stack or heap buffer → `WriteWords` (`IsWordCharacter`, `StartsWordInsideIdentifier`, `IsCapitalized`) → invariant casing | I1 I2 I3 I6 I7 |
| F3 | Options and word splitting | the `CaseConversionOptions` overloads of the four conversions and `SplitWords(s)` / `SplitWords(s, options)` → `FindWords` → `SplitWordsIterator` (`IsBoundary`, `WordBoundaries`, `PunctuationHandling`) or the caller's `WordSplitter` → `WithoutEmptyWords` → `FormatWords` / `AppendWord` (`AcronymHandling`, `IsAcronym`) | I1 I2 I3 I4 I7 |
| F4 | ToTitleCase | `ToTitleCase` → `CultureInfo.CurrentCulture.TextInfo.ToTitleCase`, pinned by the en-US, invariant and tr-TR snapshots | I1 I2 I7 |
| F5 | Doc examples, package readme and docs site | XML `<example>` blocks, README and `PACKAGE.md` → `Tests.DocExamples` (`DocExampleRotTests`, `PackageReadmeTests`) → `examples/` → `docfx_project/` → `docfx.yaml` → `Validate-DocsDeploy.ps1`; `docs/migrations/` for breaking changes | I8 I9 |
| F6 | Packaging and release | `Directory.Build.props` / `.targets` → pack (with `PACKAGE.md`) → PublicAPI analyzers → package validation baseline → SourceLink (`sourcelink.yaml`) → `reproducible-build.yaml` → `sbom.yaml` / `third-party-notices.ps1` → `release.yaml` | I7 I8 I9 |
| F7 | CI gates | `pr.yaml` stages and `build-pr.ps1` (`coverlet.runsettings`, `tfm-parity.ps1`, `normalize-trx.py`) → `stryker.yaml`, `fuzz.yaml` (`Tests.Fuzz` properties), `Tests.Snapshots` (`*.verified.txt`), `aot-smoke.yaml` (`Tests.Aot`), `benchmarks.yaml` / `pr-benchmarks.yaml`, `cross-platform-differential.yaml`, `build-all-versions.yaml`, `protected-files.yaml`, security scans (`codeql`, `semgrep`, `scorecard`, `actions-audit`, `license-audit`, `security-alerts`); repository tooling in `scripts/` and `.githooks/` | I9 I7 I2 |
