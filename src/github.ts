import * as core from '@actions/core';

export async function exposeRuntime() {
  const keys = Object.keys(process.env)
    .filter(key => key.startsWith('ACTIONS_'))
    .sort();
  await core.group('Exposed runtime variables', async () => {
    for (const key of keys) {
      core.exportVariable(key, process.env[key]);
      core.info(key);
    }
  });
}
