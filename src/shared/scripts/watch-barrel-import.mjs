import { watch } from "chokidar";
import { exec } from "node:child_process";
import { basename } from "node:path";

let timer;

const generate = (path) => {
  if (basename(path) === "index.ts") return;
  if (!/\.(ts|tsx)$/.test(path)) return;

  clearTimeout(timer);

  timer = setTimeout(() => {
    exec("bun run generate:import", (error, stdout, stderr) => {
      if (error) {
        console.error(error);
        return;
      }

      if (stdout) console.log(stdout);
      if (stderr) console.error(stderr);
    });
  }, 300);
};

watch("src", {
  ignoreInitial: true,
  persistent: true
})
  .on("add", generate)
  .on("unlink", generate);
