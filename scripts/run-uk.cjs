const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const stateFile = path.resolve(__dirname, '../tests/uk/state/uk-auth.json');
const authStateMaxAgeHours = Number(process.env.AUTH_STATE_MAX_AGE_HOURS ?? 24);
const authStateMaxAgeMs = authStateMaxAgeHours * 60 * 60 * 1000;
const forceRenew = process.env.FORCE_AUTH_RENEW === 'true';

function isStateFresh(filePath) {
  if (!fs.existsSync(filePath)) {
    return false;
  }

  try {
    const stats = fs.statSync(filePath);
    return Date.now() - stats.mtimeMs <= authStateMaxAgeMs;
  } catch {
    return false;
  }
}

const runCommand = (command) => {
  const result = spawnSync(command, { stdio: 'inherit', shell: true });
  if (result.error) {
    console.error(`Command failed: ${command}`);
    console.error(result.error);
    process.exit(1);
  }
  return result;
};

const needsStateGeneration = forceRenew || !isStateFresh(stateFile);
if (needsStateGeneration) {
  console.log(`Generating UK auth state. Force renew: ${forceRenew}. Max age: ${authStateMaxAgeHours}h.`);
  const setupResult = runCommand('npm run test:uk:setup-state');
  if (setupResult.status !== 0) {
    process.exit(setupResult.status);
  }
}

runCommand('npx playwright test --project="UK Tests" --headed --timeout=360000');
