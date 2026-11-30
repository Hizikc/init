import * as builders from '../core/builders.js';

const args = process.argv.slice(2);

const projectName = args.find(arg => !arg.startsWith('-')) || 'NoNameProject';

