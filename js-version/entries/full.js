import * as builders from '../core/builders.js';

const args = process.argv.slice(2);

const projectName = args.find(arg => !arg.startsWith('-')) || 'NoNameProject';

//Добовление git
const hasGit = args.includes('--git') || args.includes('-g');

//Создание папок
const hasFolders = args.includes('--directories') || args.includes('--dirs') || args.includes('-d');

//Создание файлов
const hasFiles = args.includes('--files') || args.includes('-f');

//git
if (hasGit) {
    builders.addGit(projectName);
}

//folders
if (hasFolders) {
    builders.addFolders(projectName);
}


//
if (hasFiles) {
    builders.addFiles(projectName);
}

