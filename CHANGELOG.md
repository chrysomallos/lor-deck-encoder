# lor-deck-encoder - Legends of Runeterra - Deck Codes

## 3.0.1 - unreleased

### Changes

- Bump versions of dependency modules and _Yarn_ version.
- Download the _Data Dragon_ languages in parallel.
- Generate the HTML page with _hastscript_ instead of string templates, which escapes the inserted values and fixes the unclosed heading. This adds the dependencies _hastscript_, _hast-util-format_ and _hast-util-to-html_.
- Replace the `postinstall` script with a manual `fill-cache` script, so installing no longer downloads about 50 MB of unused data.
- Migrate fs module to fs/promises for async file operations and adjust tests.
- Remove unused development dependency _@babel/plugin-syntax-import-assertions_, which caused a peer dependency warning with _@babel/core_ v8.

### Fixes

- Ensure CTRF report is written.
- Fix the command line ignoring a deck code passed without `--code`. Since _camelcase_ 9 the positional arguments of _minimist_ keep the key `_` instead of being renamed to an empty string.
- Fix the command line taking a deck code after `--verify` as the value of that flag.
- Skip _Data Dragon_ sets that fail to download instead of caching the error response. The failures are collected in `lastError`.

### Security

- Bump _cross-spawn_ from 7.0.6 to 7.1.2, fixing Windows-only vulnerabilities. It is only used by the development dependencies _eslint_ and _c8_ and is not installed with this module, so the published package is not affected:
  - [CVE-2026-137199](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) (critical): command injection when spawning batch files.
  - [CVE-2026-137198](https://github.com/advisories/GHSA-m6qr-m48x-3xhh) (high): argument injection via backslashes before a double quote.
  - [CVE-2026-137197](https://github.com/advisories/GHSA-w3gc-668g-rf8f) (high): command injection when the command is not a plain program name or path.
- Bump _minimatch_ from 11.0.5 to 11.0.22. It is only used by the development dependencies _eslint_, _mocha_, _c8_ and _ctrf_ and is not installed with this module, so the published package is not affected:
  - [CVE-2026-140008](https://github.com/advisories/GHSA-cf2h-pxjq-68xw) (high): quadratic compile time for long wildcard patterns.
  - [CVE-2026-140006](https://github.com/advisories/GHSA-c859-jr93-m5j4) (medium): `minimatch.escape()` output matches more or less than the literal input.
- Force _glob_ 15.0.21 for all development dependencies and bump _minimatch_ to 11.0.33. Neither is installed with this module, so the published package is not affected:
  - _glob_: [GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c), [GHSA-c2rc-mfgr-7g6v](https://github.com/advisories/GHSA-c2rc-mfgr-7g6v), [GHSA-hp5p-9wvv-f553](https://github.com/advisories/GHSA-hp5p-9wvv-f553), [GHSA-ph72-6qx5-m2gq](https://github.com/advisories/GHSA-ph72-6qx5-m2gq) (medium) and [GHSA-w4g8-mp59-hhc3](https://github.com/advisories/GHSA-w4g8-mp59-hhc3) (low).
  - _minimatch_: [GHSA-p9q2-3w37-w9wr](https://github.com/advisories/GHSA-p9q2-3w37-w9wr) and [GHSA-69rp-mmxg-f33g](https://github.com/advisories/GHSA-69rp-mmxg-f33g) (medium).

## 3.0.0 - 2026-10-06

### Changes

- **(BREAKING)** Upgrade to _Node.js_ v26.x.
- Bump development dependency modules and _Yarn_ version.
- Add additional performance logging for `Base32`, `Encoder`, `Shuffle`, and `VarInt` performance tests.
- Add a node benchmark module to validate performance changes.

### Fixes

- Add resolution for _yargs_, a dependency of _c8_, to fix incompatibility with _Node.js_ v26.x.

## 2.1.0 - 2026-03-07

### Features

- Added environment detection to enable this module to work seamlessly in browser environments, allowing deck encoding and decoding directly in client-side applications.

## 2.0.6 - 2025-11-29

### Changes

- Improve performance of decode method in `Encoder` by 25%.

## 2.0.5 - 2025-10-31

### Changes

- Bump development dependency modules and _Yarn_ version.

### Fixes

- Fixed errors while running tests.

## 2.0.4 - 2025-04-27

### Changes

- Bump some development dependency module versions and adjust test imports.

### Fixes

- Fixed an issue where the CLI got stuck if the data dragon source returned an error.

## 2.0.3 - 2025-01-19

### Changes

- Bump some development dependency module versions.

### Fixes

- Refactor data dragon export and fix languages including descriptions.

## 2.0.2 - 2024-11-17

### Changes

- Bump some development dependency module versions.

### Fixes

- Fixed an issue with detection of correct deck version.
- Fixed the tests for shuffle and encoder.
- Add missing tests for some tools.
- Improve performance test cases.

## 2.0.1 - 2024-09-22

### Fixes

- Fixed alphanumeric faction sort issue, by using a generated faction sort value.

### Changes

- Use group by methods to optimize the deck encoder and make it side effect free.

## 2.0.0 - 2024-08-17

### Changes

- Use node 22.x as base version and update some implementations.
- Use correct sorting algorithm for deck code generator.

## 1.2.0 - 2024-07-19

### Features

- Add [Data Dragon](https://developer.riotgames.com/docs/lor#data-dragon) to generate deck information.
- Added a command line for direct usage or testing.

## 1.1.0 - 2022-05-19

### Updates

- Add new faction 'Runeterra'.

### Fixes

- Fixes some descriptions and tests.
- Fix pure ESM module.

## 1.0.1 - 2022-03-26

### Fixes

- Fixes wrong version definition for 'Shurima' and 'Mount Targon' faction.
- Fixed export in index to fit correct style.
- Fixed LICENSE file name and README description.

### Improvements

- Added missing JSDoc at several points.

## 1.0.0 - 2022-02-08

### Initial

- First implementation of the deck codes decoder and encoder, based on Riot Games [Implementation](https://github.com/RiotGames/LoRDeckCodes).
