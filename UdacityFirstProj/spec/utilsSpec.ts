import path from 'path';
import { promises as fs } from 'fs';
import { fileExists } from '../src/utils';

describe('doesFileExist() (beginner tests)', () => {
  it('is true when a file exists', async () => {
    const p = path.join(__dirname, 'dummy.txt');
    await fs.writeFile(p, 'hello');
    const ok = await fileExists(p);
    expect(ok).toBeTrue();
    await fs.unlink(p);
  });

  it('is false when a file is missing', async () => {
    const p = path.join(__dirname, 'not_real.txt');
    const ok = await fileExists(p);
    expect(ok).toBeFalse();
  });
});
