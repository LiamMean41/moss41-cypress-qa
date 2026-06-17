const { spawnSync } = require("child_process");

// On this machine ELECTRON_RUN_AS_NODE is set globally, which makes Cypress's
// bundled Electron binary treat its own CLI flags as Node/V8 flags and crash
// with "bad option: --smoke-test". Stripping it just for the child process
// keeps the fix local instead of touching the user's shell/profile.
const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;

const args = process.argv.slice(2);
const result = spawnSync("npx", ["cypress", ...args], {
  stdio: "inherit",
  env,
  shell: true,
});

process.exit(result.status ?? 1);
