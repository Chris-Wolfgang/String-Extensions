window.BENCHMARK_DATA = {
  "lastUpdate": 1798351699948,
  "repoUrl": "https://github.com/Chris-Wolfgang/String-Extensions",
  "entries": {
    "Mutation score": [
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "99dea8f89a92adb311d5d7c6c47bd25ca448c889",
          "message": "chore: take the template's remaining .gitignore entries (#226)\n\nAdditive: the entries this repository did not already have are appended with\nthe template's own comments, and nothing it does have is touched. A wholesale\ncopy would drop repo-specific entries and could move a !negation relative to\nthe pattern it exempts.\n\n  _site/                     DocFX output at any depth, not just\n                             docfx_project/_site/\n  docfx_project/api/*.yml    metadata docfx generates per public type; the\n                             hand-written index.md and README.md stay tracked\n  *.template                 the sidecars scripts/upgrade.ps1 writes for files\n                             needing a manual merge - resolve and delete them,\n                             never commit them\n\nChecked before appending: no tracked file in this repository matches any of\nthe new patterns.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T22:21:35Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/99dea8f89a92adb311d5d7c6c47bd25ca448c889"
        },
        "date": 1790489277555,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 90.62,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "99dea8f89a92adb311d5d7c6c47bd25ca448c889",
          "message": "chore: take the template's remaining .gitignore entries (#226)\n\nAdditive: the entries this repository did not already have are appended with\nthe template's own comments, and nothing it does have is touched. A wholesale\ncopy would drop repo-specific entries and could move a !negation relative to\nthe pattern it exempts.\n\n  _site/                     DocFX output at any depth, not just\n                             docfx_project/_site/\n  docfx_project/api/*.yml    metadata docfx generates per public type; the\n                             hand-written index.md and README.md stay tracked\n  *.template                 the sidecars scripts/upgrade.ps1 writes for files\n                             needing a manual merge - resolve and delete them,\n                             never commit them\n\nChecked before appending: no tracked file in this repository matches any of\nthe new patterns.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T22:21:35Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/99dea8f89a92adb311d5d7c6c47bd25ca448c889"
        },
        "date": 1791100822523,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 90.62,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4601e16b697c71b1c278a22487c54d07273991c3",
          "message": "build(deps): bump the github-actions group with 4 updates (#229)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/v1.22.1...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\nUpdates `github/codeql-action/init` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `github/codeql-action/analyze` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-11T01:36:02Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/4601e16b697c71b1c278a22487c54d07273991c3"
        },
        "date": 1791698891596,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 90.62,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "925fc4ca9e157a92ba4800faf1eb091e1e9d5e35",
          "message": "Bump the dotnet-dependencies group with 4 updates (#250)\n\nBumps cyclonedx from 6.2.0 to 6.3.1\nBumps Meziantou.Analyzer from 3.0.294 to 3.0.303\nBumps Microsoft.SourceLink.GitHub from 10.0.401 to 10.0.402\nBumps Microsoft.VisualStudio.Threading.Analyzers from 18.7.23 to 18.12.1\n\n---\nupdated-dependencies:\n- dependency-name: cyclonedx\n  dependency-version: 6.3.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.303\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.402\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.VisualStudio.Threading.Analyzers\n  dependency-version: 18.12.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-16T11:46:09Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/925fc4ca9e157a92ba4800faf1eb091e1e9d5e35"
        },
        "date": 1792303648775,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 90.62,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3f50c51be250df8d6850dda4a2832aeafe37d9be",
          "message": "deps(semgrep): OpenTelemetry 1.45.2 / 0.66b2 overrides, with the lock regenerated (#336)\n\n* deps(semgrep): move the OpenTelemetry overrides to 1.45.2 and regenerate the lock\n\nsemgrep.yaml installs semgrep.txt with --no-deps --require-hashes, so bumping only the\noverrides leaves CI running the old versions. Regenerated from the overrides with uv, which\nchanges only the OpenTelemetry family. Also corrects the lockstep comment to the new versions.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* deps(semgrep): restore the generated-by line in the lock header\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T17:24:05Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/3f50c51be250df8d6850dda4a2832aeafe37d9be"
        },
        "date": 1794140830295,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 90.62,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "add7633dff9f994eebbaef7787cf01f59546df70",
          "message": "docs(scorecard): record the first published score (7.5) as the floor (#349)\n\nscorecard.dev published the first score for main at 01cdaec on 2026-11-13. The per-check table replaces the 'once the first score is published' placeholder in the Floor section.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-13T18:57:42Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/add7633dff9f994eebbaef7787cf01f59546df70"
        },
        "date": 1794748410967,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Extensions.String.Tests.Unit)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "789955bce63a00a5d426f4d3975b00f893a61403",
          "message": "docs: list the not-yet-required checks; README no longer says all five legs gate (#366) (#373)\n\nThe active ruleset requires 8 contexts. RELEASE-WORKFLOW-SETUP.md listed\nChangelog Fragment Check as required and omitted Stage 4/5, both AOT\nsmoke legs and Reproducible build; README said all five test legs must\npass although the ARM64 stages are not required.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T20:54:56Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/789955bce63a00a5d426f4d3975b00f893a61403"
        },
        "date": 1795355398941,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Extensions.String.Tests.Unit)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0424653fbe8f54d13dbec08b86b2257430c46567",
          "message": "docs(pack): ship a package readme with absolute links and nuget.org-safe badges (#386) (#401)\n\n* docs(pack): ship a package readme with absolute links and nuget.org-safe badges (#386)\n\nThe repository README was packed as the NuGet readme. On nuget.org its eleven\nrelative links are plain text, and the OpenSSF Scorecard badge host is not on\nnuget.org's image allow list. The fleet badge canon keeps the Scorecard badge\nin the repository README, so the package now gets its own short PACKAGE.md:\nwhat it is, install, quick start, method table, links to the docs site and\nrepository, all absolute, badges from img.shields.io only.\n\nPackageReadmeTests (Tests.DocExamples) fails when PACKAGE.md drops a public\nStringExtensions method name, gains a relative link, or an image from another\nhost.\n\nCloses #386\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(package-readme): use named groups with ExplicitCapture (MA0023)\n\nInspectCode flagged both regexes in PackageReadmeTests (code-scanning #38,\n#39) for capturing unneeded groups.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T15:52:08Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/0424653fbe8f54d13dbec08b86b2257430c46567"
        },
        "date": 1795932579318,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Extensions.String.Tests.Unit)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "69c9e8a83d1d0e7c466169922c9177709ebc3d97",
          "message": "test(aot): delete the AotSmoke harness; Tests.Aot covers it (#410)\n\nStep 3 of the approved Tests.Aot conversion plan (Group 1): remove the\nhand-written tests/Wolfgang.Extensions.String.Tests.AotSmoke console\nconsumer, its .slnx entry and its row in docs/setup.md. aot-smoke.yaml\npublishes every PublishAot project, so Tests.Aot (the unit suite built as\na Native AOT executable) is now the only harness; check names unchanged.\n\nRefs Chris-Wolfgang/IEquatable-Extensions#158\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T21:26:01Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/69c9e8a83d1d0e7c466169922c9177709ebc3d97"
        },
        "date": 1796537337619,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Extensions.String.Tests.Unit)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "693a8bafe7b60f8fd9796df47b76d1270bd8ddc9",
          "message": "docs: say the .NET SDK requirement is for building, not a consumer TFM limit (#421)\n\nThe SDK prerequisite lines read as if a consumer's project must target the\nnewest framework (\"required for the repo's netNN.0 target; older SDKs cannot\nload the csproj\"). The SDK only applies to building this repository; the\npackage ships net462;netstandard2.0;net8.0;net10.0 for consumers. Same fix as ETL-SqlBulkCopy#745.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-10T01:54:28Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/693a8bafe7b60f8fd9796df47b76d1270bd8ddc9"
        },
        "date": 1797142180670,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Extensions.String.Tests.Unit)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "72f511c3a5c38e07f47a1f70b81109a1e63a670c",
          "message": "test: keep the smallest of several passes in the zero-allocation tests (#426)\n\nMeasureBytes warmed up for one pass and then measured one pass. Tiered-JIT\npromotion is triggered by a time delay rather than a call count, so on a fast\nrunner it can land in the measured pass and add a one-off allocation\n(7,488 bytes on net6.0, macos-26-arm64, on a docs-only commit).\n\nMeasure five passes after the warm-up and return the smallest. A real per-call\nallocation shows up in every pass; a one-off cannot. CaseConversionBufferTests\nalready allows 64 bytes per call of noise, so it is left as is.\n\nCloses #423\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T17:06:48Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/72f511c3a5c38e07f47a1f70b81109a1e63a670c"
        },
        "date": 1797746947878,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Extensions.String.Tests.Unit)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bf58f7ad8ea176ab564e8e1744741ed056ad3794",
          "message": "Bump the dotnet-dependencies group with 3 updates (#458)\n\nBumps dotnet-reportgenerator-globaltool from 5.6.3 to 5.6.4\nBumps jetbrains.resharper.globaltools from 2026.3.1 to 2026.3.2\nBumps Meziantou.Analyzer from 3.0.357 to 3.0.362\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.362\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-25T01:22:37Z",
          "url": "https://github.com/Chris-Wolfgang/String-Extensions/commit/bf58f7ad8ea176ab564e8e1744741ed056ad3794"
        },
        "date": 1798351696883,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Extensions.String.Tests.Unit)",
            "value": 100,
            "unit": "%"
          }
        ]
      }
    ]
  }
}