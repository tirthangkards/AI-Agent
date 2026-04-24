import fs from "fs";
import path from "path";

function renameFiles(dir) {
  fs.readdirSync(dir).forEach(file => {
    const full = path.join(dir, file);

    if (fs.statSync(full).isDirectory()) {
      renameFiles(full);
    } else if (file.endsWith(".tsx")) {
      fs.renameSync(full, full.replace(".tsx", ".jsx"));
    }
  });
}

renameFiles("./src");