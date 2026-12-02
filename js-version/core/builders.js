import path from 'path';
import * as action from './actions.js';

export function addGit(projectName) {
    action.runCmd('git init', projectName);
    action.makeFile(`${projectName}/.gitignore`);
    action.runCmd('git branch -M main', projectName);
}

export function addFolders(projectName) {
    action.makeDir(path.join(projectName, 'src'));
    action.makeDir(path.join(projectName, 'assets'));
    action.makeDir(path.join(projectName, 'config'));
}

export function addFiles(projectName) {
  action.makeFile(`${projectName}/README.md`);
}

export function addLang(projectName, lang) {
  addFolders(projectName);

  if (lang === 'py') {
    action.makeFile(`${projectName}/src/main.py`);
    action.runCmd('python -m venv .venv', projectName);
  }

  if (lang === 'js') {
    action.makeFile(`${projectName}/src/main.js`);
    action.runCmd('npm init -y', projectName);
  }
}


