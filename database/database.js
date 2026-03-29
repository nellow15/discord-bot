import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'data.json');

function read() {
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({}));
    return {};
  }
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
  } catch {
    return {};
  }
}

function write(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

function get(key) {
  return read()[key];
}

function set(key, value) {
  const db = read();
  db[key] = value;
  write(db);
}

function del(key) {
  const db = read();
  delete db[key];
  write(db);
}

export default { get, set, del, read, write };
