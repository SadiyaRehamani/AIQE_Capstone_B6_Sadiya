import fs from 'fs';
import path from 'path';

export class DataUtil {
  static readJson<T>(relativePath: string): T {
    const absolutePath = path.resolve(process.cwd(), relativePath);
    return JSON.parse(fs.readFileSync(absolutePath, 'utf8')) as T;
  }
}
