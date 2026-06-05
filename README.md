# cpf-validator-br

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js >=18](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](package.json)

Lightweight JavaScript utilities to validate, format and clean Brazilian CPF numbers.

CPF, short for Cadastro de Pessoas Fisicas, is the Brazilian individual taxpayer registry number. This package focuses on a small, dependency-free API that works in modern Node.js projects and browser bundlers.

## Features

- Validates formatted and unformatted CPF values.
- Rejects invalid repeated-digit sequences such as `000.000.000-00`.
- Formats CPF values as `000.000.000-00`.
- Cleans CPF-like input by removing non-digit characters.
- Ships with TypeScript declarations.
- Has zero runtime dependencies.

## Installation

```bash
npm install cpf-validator-br
```

For local development after cloning the repository:

```bash
npm install
```

## Usage

```js
import { isValidCpf, validarCpf, formatCpf, cleanCpf } from "cpf-validator-br";

isValidCpf("529.982.247-25"); // true
validarCpf("52998224725"); // true
formatCpf("52998224725"); // "529.982.247-25"
cleanCpf("529.982.247-25"); // "52998224725"
```

## API

### `isValidCpf(value)`

Validates a CPF value. The input can be formatted or unformatted.

```js
isValidCpf("111.444.777-35"); // true
isValidCpf("111.444.777-34"); // false
```

### `validarCpf(value)`

Portuguese alias for `isValidCpf`.

```js
validarCpf("52998224725"); // true
```

### `formatCpf(value)`

Formats an 11-digit CPF value as `000.000.000-00`.

```js
formatCpf("52998224725"); // "529.982.247-25"
```

If the cleaned value does not contain exactly 11 digits, this function throws an error.

### `cleanCpf(value)`

Removes all non-digit characters from a CPF-like value.

```js
cleanCpf("529.982.247-25"); // "52998224725"
```

## Examples

Run the included example:

```bash
node examples/basic.js
```

## Online Demo

You can also test CPF validation online using the free Utinix tool:

https://utinix.com/pt/cpf/validar

## Testing

```bash
npm test
```

Tests use the native Node.js test runner, so no test framework dependency is required.

## Project Structure

```text
.
+-- src/
|   +-- index.d.ts
|   `-- index.js
+-- test/
|   `-- index.test.js
+-- examples/
|   `-- basic.js
+-- CHANGELOG.md
+-- LICENSE
+-- package.json
`-- README.md
```

## NPM Publishing Checklist

Before publishing, verify the package metadata and run the test suite:

```bash
npm test
npm publish --dry-run
```

When the package is ready:

```bash
npm publish
```

## Requirements

- Node.js 18 or newer.
- NPM for installation, testing and publishing workflows.

## License

MIT. See [LICENSE](LICENSE) for details.
