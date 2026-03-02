import { createRsbuild, loadConfig } from '@rsbuild/core';

async function main() {
  const { content } = await loadConfig({ path: './rsbuild.config.ts' });
  const rsbuild = await createRsbuild({ rsbuildConfig: content });
  const devServer = await rsbuild.createDevServer();

  const environments = devServer.environments;
  const envName = Object.keys(environments)[0];
  const env = environments[envName];

  console.log('environment:', envName);

  try {
    const mod = await env.loadBundle('index');
    // console.log('loadBundle result:', JSON.stringify(mod, null, 2));
    // console.log(
    //   'test:',
    //   mod?.default?.result === 'hello from esm-pkg'
    //     ? '✅ PASS — default export resolved correctly'
    //     : `❌ FAIL — got: ${JSON.stringify(mod?.default?.result)}`,
    // );
  } catch (e) {
    console.error('loadBundle error:', e);
  }

  await devServer.close();
}

main().catch(console.error);
