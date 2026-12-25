// Build and deploy commands for Cloudflare Workers Builds, chosen by branch.
//   node scripts/ci.mjs build    — main: production build; any other branch: preview build (drafts shown, not indexed)
//   node scripts/ci.mjs deploy   — main: `wrangler deploy`; any other branch: `wrangler preview` (a Worker Preview named after the branch)
// Workers Builds sets WORKERS_CI_BRANCH. Locally, pass BRANCH=... to try either path.
import { execSync } from "node:child_process";

const branch = process.env.WORKERS_CI_BRANCH || process.env.BRANCH || "main";
const prod = branch === "main";
const step = process.argv[2];
const run = (cmd) => {
  console.log(`[${branch}] ${cmd}`);
  execSync(cmd, { stdio: "inherit" });
};

if (step === "build") run(prod ? "npm run build" : "npm run build:preview");
else if (step === "deploy") {
  // Branch builds use Cloudflare's Worker Previews: Workers Builds gives them the preview's own tag,
  // which `wrangler versions upload` refuses ("must match the name of your Worker").
  run(prod ? "npx wrangler deploy" : "npx wrangler preview");
} else {
  console.error("usage: node scripts/ci.mjs build|deploy");
  process.exit(1);
}
