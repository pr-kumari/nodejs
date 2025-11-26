import fs from 'fs';

export function readConfig() {
    return fs.readFileSync('./config.json', 'utf-8');
}