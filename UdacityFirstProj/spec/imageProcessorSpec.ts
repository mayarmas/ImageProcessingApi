import path from 'path';
import { promises as fs } from 'fs';
import { resizeImage } from '../src/imageProcessor';
import { fileExists } from '../src/utils';

describe('resizeImage() (beginner tests)', () => {
  it('creates a resized image in public/thumbs', async () => {
    // use a size that you probably didn't use before (to avoid cache confusion)
    const outPath = await resizeImage('image', 123, 77);

    // the function should return the full path to the saved file
    expect(typeof outPath).toBe('string');

    // the file should exist on disk now
    const exists = await fileExists(outPath);
    expect(exists).toBeTrue();

    const fileName = path.basename(outPath);
    expect(fileName).toBe('image_w123_h77.jpg');
  });

  it('returns the same file on the second call (uses cache)', async () => {
    // first call (should create the file if not there)
    const firstPath = await resizeImage('image', 140, 99);
    // get its last modified time
    const firstStat = await fs.stat(firstPath);

    const secondPath = await resizeImage('image', 140, 99);
    const secondStat = await fs.stat(secondPath);

    // paths should be exactly the same
    expect(secondPath).toBe(firstPath);

    expect(secondStat.mtimeMs).toBe(firstStat.mtimeMs);
  });

  it('throws an error when the source image is missing', async () => {
    let gotError: unknown = null;

    try {
      await resizeImage('does_not_exist', 100, 100);
    } catch (e) {
      gotError = e;
    }

    expect(gotError).toBeTruthy(); 
  });
});
