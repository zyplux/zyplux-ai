import * as og from '@zyplux/og';
import { ogImagePlugin } from '@zyplux/web/og-image-plugin';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { build, createServer } from 'vite';
import { expect } from 'vitest';
import { test as base } from 'vitest';

const PNG_SIGNATURE = Uint8Array.fromHex('89504e470d0a1a0a');
const PNG_WIDTH_OFFSET = 16;
const PNG_DATA_URI_PREFIX = 'data:image/png;base64,';

const SHARE_IMAGE_WIDTH = 1200;
const CARD_WIDTH = 120;
const CARD_HEIGHT = 63;
const TINY_SVG_SIZE = 4;
const GRID_WIDTH = 40;
const GRID_HEIGHT = 30;

const pngWidth = ({ buffer, byteLength, byteOffset }: Uint8Array) =>
  new DataView(buffer, byteOffset, byteLength).getUint32(PNG_WIDTH_OFFSET);

const expectPng = (png: Uint8Array, width: number) => {
  expect(Uint8Array.from(png.subarray(0, PNG_SIGNATURE.length))).toEqual(PNG_SIGNATURE);
  expect(pngWidth(png)).toBe(width);
};

const expectPngDataUri = (uri: string, width: number) => {
  expect(uri.startsWith(PNG_DATA_URI_PREFIX)).toBe(true);
  expectPng(Uint8Array.fromBase64(uri.slice(PNG_DATA_URI_PREFIX.length)), width);
};

const expectShareImage = async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'share-image-'));
  const server = await createServer({ configFile: false, plugins: [ogImagePlugin()], root, server: { port: 0 } });
  try {
    await server.listen();
    const response = await fetch(new URL('og.png?preview', server.resolvedUrls?.local[0]));
    expect(response.headers.get('content-type')).toBe('image/png');
    const preview = new Uint8Array(await response.arrayBuffer());
    expectPng(preview, SHARE_IMAGE_WIDTH);
    await build({
      build: { lib: { entry: fileURLToPath(import.meta.resolve('@zyplux/web/config')), formats: ['es'] } },
      configFile: false,
      plugins: [ogImagePlugin()],
      root,
    });
    const published = await readFile(path.join(root, 'dist/og.png'));
    expect(published.equals(preview)).toBe(true);
  } finally {
    await server.close();
    await rm(root, { force: true, recursive: true });
  }
};

const helpers = {
  CARD_HEIGHT,
  CARD_WIDTH,
  createElement,
  expectPng,
  expectPngDataUri,
  expectShareImage,
  GRID_HEIGHT,
  GRID_WIDTH,
  TINY_SVG_SIZE,
};

export const it = base.extend<{ app: typeof helpers & typeof og }>({
  app: async ({}, provide) => {
    await provide({ ...og, ...helpers });
  },
});
export { describe } from 'vitest';
