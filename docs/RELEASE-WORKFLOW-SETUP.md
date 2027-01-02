# Release Workflow Setup Guide

This guide explains how to configure a repository to use the standard `release.yaml` workflow. The same checklist applies whether you are bootstrapping a new repo from `repo-template` or auditing an existing one.

## Overview

The release workflow triggers when you **publish a GitHub Release** and implements a comprehensive validation and automatic deployment process that:
- ✅ Checks the release tag matches a `<Version>` (or `<PackageVersion>`) declared in `src/`
- ✅ Tests all target frameworks per test project on Windows
- ✅ Enforces the coverage gates (line coverage per assembly: `CODECOV_MINIMUM` for `src/`, `CODECOV_TEST_MINIMUM` for `tests/`, both set at the top of `release.yaml`)
- ✅ Validates NuGet package integrity with smoke tests and generates a CycloneDX SBOM
- ✅ Builds the DocFX documentation before publishing, so a docs failure blocks the package
- ✅ Records a SLSA build-provenance attestation for every package (`gh attestation verify`)
- ✅ Publishes to NuGet.org via OIDC trusted publishing — no stored API key
- ✅ Deploys the versioned documentation to `gh-pages`
- ✅ Attaches the packages, SBOM and coverage report to the GitHub Release

## Required Configuration

Complete the following one-time setup so that the workflow can publish releases.

### Configure NuGet.org Trusted Publishing

The workflow authenticates to NuGet.org with a short-lived token minted from the GitHub Actions OIDC identity (`NuGet/login`); there is **no `NUGET_API_KEY` secret** to create or rotate. NuGet.org must be told which workflow is allowed to publish.

**Location:** [NuGet.org → Account → Trusted Publishing](https://www.nuget.org/account/trustedpublishing)

1. Click **Add** (or **Create**) a trusted publishing policy.
2. **Repository owner:** the GitHub account/org that owns the repo (for example `Chris-Wolfgang`)
3. **Repository:** the repository name
4. **Workflow file:** `release.yaml`
5. **Environment:** leave blank — the canonical workflow does not use a GitHub environment
6. Save. The policy's **NuGet.org user** must match the `user:` input of the `NuGet login` step in `release.yaml`.

**What this does:** When `publish-nuget` runs, `NuGet/login` exchanges the job's OIDC token (the job requests `id-token: write`) for a temporary NuGet API key scoped to the packages the policy allows. The key never leaves the job. Full reference: [Trusted publishing on NuGet.org](https://learn.microsoft.com/nuget/nuget-org/trusted-publishing).

> **Policy scopes:** a policy says whether it may publish *new packages* and/or *new versions of existing packages*, optionally narrowed by a package-ID glob. For a repo that has never published, the policy needs the new-package scope (or push the first version by hand and let the policy handle the rest). A policy for a **private** repository starts as *temporarily active* for 7 days and becomes permanent on the first successful publish.

### Verify Branch Protection Rules

**Location:** Settings → Rules → Rulesets (or Settings → Branches → main)

> **Note:** [repo-template](https://github.com/Chris-Wolfgang/repo-template) provides `scripts/Setup-BranchRuleset.ps1`, which creates the ruleset interactively (option `[1]` for single-developer mode, `[2]` for multi-developer mode) with the required checks below already listed; this repository does not carry a copy, nor `scripts/Fix-BranchRuleset.ps1`, which needs it. The [repository baseline](https://github.com/Chris-Wolfgang/repo-template/blob/main/docs/repository-baseline.md) (items 9 and 10) is the audited standard.

Ensure the following settings are enabled:

- ✅ **Require a pull request before merging**
  - **Single developer repos:** 0 approvals (default)
  - **Multi-developer repos:** 1+ approvals (recommended)
- ✅ **Require status checks to pass before merging**, with these contexts:
  - "Protected Files Guard"
  - "Detect .NET Projects"
  - "Stage 1: Linux Tests (.NET 5.0-10.0) + Coverage Gate"
  - "Stage 2: Windows Tests (.NET 5.0-10.0, Framework 4.6.2-4.8.1)"
  - "Stage 3: macOS Tests (.NET 6.0-10.0)"
  - "Security Scan (DevSkim)"
  - "Security Scan (CodeQL) (csharp)"
  - "Secrets Scan (gitleaks)"
  - "ReSharper InspectCode" (`pr.yaml`)
  - "Changelog Fragment Check" (`pr.yaml`)
  - "Stage 4: Linux ARM64 Tests" and "Stage 5: Windows ARM64 Tests" (`pr.yaml`)
  - "AOT smoke (linux-x64)" and "AOT smoke (linux-arm64)" (`aot-smoke.yaml`)
  - "Reproducible build" (`reproducible-build.yaml`)
  - Also meant to be required, and run on every PR to `main`, but not in this repository's ruleset yet (add it once it has a green run on `main`, with `Add-RequiredCheck.ps1`):
    - "actionlint" (`actions-audit.yaml`; not path-filtered, so it can be required)
- ✅ **Require conversation resolution before merging**
- ✅ **Block force pushes** and **Restrict deletions**
- ⬜ **Require linear history** — optional. `Setup-BranchRuleset.ps1 -RequireLinearHistory` adds it (and limits merges to squash/rebase); stacked PRs then use `scripts/restack.ps1` after each merge, see [STACKED-PRS.md](https://github.com/Chris-Wolfgang/repo-template/blob/main/docs/STACKED-PRS.md) in repo-template. It is being trialled per repo, not fleet-wide.

**What this does:** Ensures all code merged to `main` has passed comprehensive validation, preventing broken releases. Keep the ruleset **active** — disable nothing to merge; a configuration-only PR passes the protected-file guard on review, and a mixed PR is split (baseline item 10).

## Cutting a Release

1. Make sure every merged PR that touched `src/` left a fragment in `changelog/unreleased/` (the `Changelog Fragment Check` enforces this).
2. On a release branch, assemble the changelog and bump the version:
   ```powershell
   pwsh ./scripts/changelog.ps1 bump                  # prints the derived next version
   pwsh ./scripts/changelog.ps1 assemble -Version X.Y.Z
   ```
   Set `<Version>X.Y.Z</Version>` in the `src/` csproj(s) to the same value — `validate-release` fails unless the tag matches a `<Version>` or `<PackageVersion>` found under `src/` — and merge that PR.
3. Start the release by **pushing the tag**. The workflow runs on `push: tags: ['v*']`, attaches the assets to a draft release, and publishes the release itself. Pick one:
   - **Tag only:** the workflow creates the release, titled with the tag, with GitHub's generated notes.
     ```powershell
     git fetch origin
     git tag vX.Y.Z origin/main
     git push origin vX.Y.Z
     ```
   - **Your own title and notes:** on the **Releases** page choose **Draft a new release**, enter the tag name `vX.Y.Z` with target `main`, write the title and notes (the new CHANGELOG section is a good body) and click **Save draft**. Then push the tag as above. The workflow finds the draft by its tag, adds the assets, appends the generated notes and publishes it.
4. **Never click Publish release.** Releases here are immutable once published, so a release published by hand can take no assets. The workflow's first step fails such a run before anything is built; delete that release and its tag, then start again from step 3.
5. A tag with a `-` in it (`v1.2.0-beta.1`) is published as a pre-release and its docs do not replace the site root. For a test run the tag still has to match the csproj: set `<Version>0.0.1-test</Version>` and tag `v0.0.1-test`, or the run stops at the version check.

### Expected Workflow Behavior

1. **validate-release** (3-10 minutes, Windows)
   - Checks the tag against the `<Version>` / `<PackageVersion>` values found in `src/`
   - Runs every target framework of every test project with coverage
   - Enforces the coverage gates (`CODECOV_MINIMUM` and `CODECOV_TEST_MINIMUM`) and uploads the report

2. **pack-and-validate** (2-5 minutes, Windows)
   - Generates `THIRD-PARTY-NOTICES.md` per src project (`scripts/third-party-notices.ps1`: the package's transitive NuGet closure, build-time-only packages omitted) into `obj/`, which `Directory.Build.props` packs into the package root
   - Packs NuGet packages, smoke-tests installing each one into a scratch project
   - Generates a CycloneDX SBOM (`*.bom.json`) per package
   - Uploads the packages as an artifact; sets `has-packages` for the later jobs

3. **verify-docs-build** (Windows) — skipped when there is no `docfx_project/docfx.json`
   - Builds the DocFX site without deploying, so a docs error blocks the package instead of landing after it

4. **aot-smoke** — calls `aot-smoke.yaml`: publishes every `PublishAot` project as a native binary from the tagged commit and runs it, on linux-x64 and linux-arm64. A failure blocks the package

5. **publish-nuget** (1-2 minutes, Windows) — only when packages were produced, and only after `verify-docs-build` and `aot-smoke` passed
   - `actions/attest-build-provenance` signs a SLSA provenance attestation for each `.nupkg` (recorded under the repo's Attestations; verify with `gh attestation verify <pkg>.nupkg --repo <owner>/<repo> --signer-workflow <owner>/<repo>/.github/workflows/release.yaml`)
   - `NuGet/login` mints a short-lived key via OIDC trusted publishing
   - `dotnet nuget push --skip-duplicate` for every `.nupkg`

6. **trigger-docs** — after the package is published, calls `docfx.yaml` to build and deploy the versioned docs to `gh-pages`. A release that fails before or during publishing deploys no docs. A prerelease is deployed to `versions/<tag>/` only: it does not replace the site root or `versions/latest/`, and is not added to the version picker

7. **update-release-artifacts** — attaches the `.nupkg` / `.snupkg` / `.bom.json` files, the build manifests and the zipped coverage report to a **draft** release (the one saved in the UI, or one it creates), then publishes it and reports whether the release is immutable

### Monitoring the Workflow

- **Actions tab:** shows workflow progress in real time
- **Artifacts:** each job uploads artifacts (coverage report, packages)
- **Releases:** the assets appear on the release page after `update-release-artifacts`
- **NuGet.org:** the package is visible immediately; the CDN used by `dotnet restore` can lag by minutes to half an hour
- **Docs:** run `pwsh ./scripts/Validate-DocsDeploy.ps1` after the deploy to check the `gh-pages` structure

## Troubleshooting

### `NuGet login` Fails or the Push Is Rejected With 401/403

**Problem:** `publish-nuget` fails at the login or push step.

**Solution:**
1. Confirm a trusted-publishing policy exists on NuGet.org for this owner, repository and `release.yaml` (an environment set on the policy that the workflow does not use will also fail the match)
2. Confirm the `user:` input of the `NuGet login` step is the NuGet.org account that owns the policy
3. Confirm the job still declares `id-token: write`
4. Re-run the workflow from the Actions tab (do not re-publish the release)

### Tag Does Not Match csproj Version

**Problem:** `validate-release` fails at "Validate release tag matches csproj version".

**Solution:** The tag (`v1.2.3`, leading `v` optional) must equal a `<Version>` or `<PackageVersion>` declared in a `src/` csproj. Fix the csproj (or the tag), merge, delete the release and the tag, and publish again.

### Tests Fail on a Specific Framework

**Problem:** Tests pass on some frameworks but fail on others (for example `net462`).

**Solution:**
1. Check the test logs for framework-specific issues
2. Fix compatibility issues in your code
3. Test locally: `dotnet test --framework net462`
4. Push the fix, then re-publish the release (or re-run the workflow from the Actions tab)

### Coverage Below the Gate

**Problem:** The workflow fails at "Verify coverage threshold".

**Solution:**
1. Review the `CoverageReport/Summary.txt` artifact — the gate is per assembly: `CODECOV_MINIMUM` for `src/`, `CODECOV_TEST_MINIMUM` for `tests/`, both set at the top of `release.yaml` (test code that never runs is dead code)
2. Add tests for the uncovered paths, or delete unreachable test helpers
3. Ensure tests actually run on every framework — a framework with zero tests fails on its own
4. Push the fix, then re-publish the release (or re-run the workflow from the Actions tab)

### Smoke Test Fails to Install a Package

**Problem:** The package packs but fails the smoke-test installation.

**Solution:**
1. Check the package dependencies in the `.csproj`
2. Verify framework compatibility in `<TargetFrameworks>`
3. Test locally: `dotnet pack`, then install the result into a scratch project
4. Fix the packaging issue and re-publish the release (or re-run the workflow from the Actions tab)

### Assets Not Attached to the Release

**Problem:** `update-release-artifacts` fails with "Release 'vX.Y.Z' is already published", or the run stops at "Refuse releases published directly in the UI".

**Solution:** The release was published by hand. An immutable release rejects asset uploads once it is published, so the workflow attaches the assets to a draft and publishes it itself. Delete the hand-published release and its tag, then cut the release by pushing the tag (see [Cutting a Release](#cutting-a-release)). Immutable releases is a repository setting: **Settings → General → Releases**.

## Production Release Checklist

Before publishing a production GitHub Release (for example `v1.0.0`):

- [ ] All PRs merged to `main`; `pr.yaml` green on the last one
- [ ] Every `src/` change since the last release has a changelog fragment (or the `no-changelog` label)
- [ ] `pwsh ./scripts/changelog.ps1 assemble -Version X.Y.Z` run and merged
- [ ] `<Version>X.Y.Z</Version>` set in the `src/` csproj(s) (the tag must match one of them) and merged
- [ ] Local dry run passes: `pwsh ./scripts/build-pr.ps1`
- [ ] Security tab shows no open High/Critical alerts

**After the workflow completes:**
- [ ] Verify the packages appear on NuGet.org and restore into a clean project
- [ ] Verify the docs deployed: `pwsh ./scripts/Validate-DocsDeploy.ps1`
- [ ] Verify the assets are attached to the release
- [ ] If the repo enables package validation, bump `PackageValidationBaselineVersion` to the new version in a follow-up PR once the package is on the CDN

## Workflow Architecture

```
┌──────────────────────────────────────────────────────────────┐
│  Trigger: Published GitHub Release                           │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│  validate-release (Windows)                                  │
│  • Tag == a <Version> / <PackageVersion> under src/           │
│  • Restore & Build (Release)                                 │
│  • Test every TFM of every test project, with coverage       │
│  • Coverage gates for src and tests                          │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼ (only if tests pass)
┌──────────────────────────────────────────────────────────────┐
│  pack-and-validate (Windows)                                 │
│  • THIRD-PARTY-NOTICES.md • Pack NuGet packages              │
│  • Smoke-test installation                                   │
│  • CycloneDX SBOM • Upload package artifact                  │
└──────────────────────────────────────────────────────────────┘
              │                                  │
              ▼                                  ▼
┌────────────────────────────┐    ┌────────────────────────────┐
│  verify-docs-build         │    │  aot-smoke → aot-smoke.yaml│
│  DocFX build, no deploy    │    │  (after validate-release)  │
└────────────────────────────┘    │  native publish and run    │
              │                   └────────────────────────────┘
              ▼ (only if both pass)              │
┌──────────────────────────────────────────────────────────────┐
│  publish-nuget (Windows)                                     │
│  • SLSA build-provenance attestation per .nupkg              │
│  • NuGet/login (OIDC trusted publishing)                     │
│  • dotnet nuget push --skip-duplicate                        │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼ (only if published)
┌──────────────────────────────────────────────────────────────┐
│  trigger-docs → docfx.yaml                                   │
│  versioned deploy to gh-pages; a prerelease is not latest    │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│  update-release-artifacts                                    │
│  • gh release upload: *.nupkg, *.snupkg, *.bom.json,         │
│    release-coverage.zip                                      │
└──────────────────────────────────────────────────────────────┘
```

## Support

If you encounter issues not covered in this guide:

1. Check the Actions tab of this repository on GitHub for detailed logs
2. Review the artifacts uploaded by the failed job
3. Consult the [GitHub Actions documentation](https://docs.github.com/en/actions)
4. Open an issue in this repository with:
   - Workflow run URL
   - Error message and logs
   - Steps to reproduce
