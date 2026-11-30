import path from 'path';
import { makeDir, makeFile, runCmd } from './actions.js';

export function addGit(projectName) {
    runCmd('git init', projectName);
    makeFile(`${projectName}/.gitignore`)
}

export function addFolders(projectName) {
    makeDir(path.join(projectName, 'src'));
    makeDir(path.join(projectName, 'assets'));
}

export function addLang(projectName, lang) {
  makeDir(`${projectName}/src`);

  if (lang === 'py') {
    makeFile(`${projectName}/src/main.py`);
  }

  if (lang === 'js') {
    makeFile(`${projectName}/src/main.js`);
  }
}


