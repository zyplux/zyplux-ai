# og1. [Rendering share-card graphics](og1-render.test.ts)

## og1.1 rasterizing a react card to a png

### og1.1.1 renders a react node to a png at the requested width

## og1.2 encoding svg artwork as png data uris

### og1.2.1 encodes an svg as a png data uri

### og1.2.2 draws the background grid at the requested size

## og1.3 sharing the website

### og1.3.1 the deployed share image matches the local preview

**Feature** — A link to the site should display the same image that the author previewed locally.

**Test** — Fetch the preview from Vite, verify the PNG format and width, then compare it byte for byte with the image written by a production build.
