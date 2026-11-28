import fs from 'fs';
import { execSync } from 'child_process';


export function makeDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}


export function makeFile(filePath, text) {
  fs.writeFileSync(filePath, text);
}


export function runCmd(cmd, dirPath) {
  execSync(cmd, { cwd: dirPath, stdio: 'inherit' });
}
