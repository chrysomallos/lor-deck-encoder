import assert from 'node:assert';
import {execFile} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';

const cli = fileURLToPath(new URL('../../cli.mjs', import.meta.url));
const code = 'CEAAECABAIDASDASDISC2OIIAECBGGY4FAWTINZ3AICACAQXDUPCWBABAQGSOKRM';

// an empty NODE_V8_COVERAGE keeps the child process out of the coverage report
const runCli = async (...args) => (await promisify(execFile)(process.execPath, [cli, ...args], {env: {...process.env, NODE_V8_COVERAGE: ''}})).stdout;

describe('[cli] tests', function () {
  it('should decode a positional code', async function () {
    const output = await runCli(code);

    assert.ok(output.includes("'01IO006:2'"), output);
    assert.equal(output, await runCli('--code', code));
  });

  it('should keep the positional code after the verify flag', async function () {
    const output = await runCli('--verify', code);

    assert.ok(output.includes(`${code} => `), output);
    assert.equal(output, await runCli(code, '--verify'));
  });
});
