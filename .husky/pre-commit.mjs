import { exec } from "node:child_process";

const run = (cmd) =>
  new Promise((resolve, reject) => {
    exec(cmd, (error, stdout, stderr) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(stdout || stderr);
    });
  });

try {
  const changeset = await run(
    "git diff --cached --name-only --diff-filter=ACMR"
  );

  const modifiedFiles = changeset
    .split("\n")
    .map((file) => file.trim())
    .filter(Boolean);

  // Check if any partial JSON model files are staged
  const modifiedPartials = modifiedFiles.filter((file) =>
    /(^|\/)_.*\.json$/.test(file)
  );

  if (modifiedPartials.length > 0) {
    console.log("Detected modified partial JSON files:");
    console.log(modifiedPartials.join("\n"));

    // Windows-compatible npm command
   const npmCommand =
      process.platform === "win32"
        ? "npm run build:json --silent"
        : "npm run build:json --silent";

    const output = await run(npmCommand);

    if (output) {
      console.log(output);
    }

    await run(
      "git add component-models.json component-definition.json component-filters.json"
    );

    console.log("Generated component model files added to staging.");
  }
} catch (error) {
  console.error("\nPre-commit hook failed:");
  console.error(error.message || error);
  process.exit(1);
}