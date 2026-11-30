import * as builders from '../core/builders.js';

const args = process.argv.slice(2);

const projectName = args.find(arg => !arg.startsWith('-')) || 'NoNameProject';

//Добовление git
const hasGit = args.includes('--git') || args.includes('-g');

//git
if (hasGit) {
    builders.addGit(projectName);
}
