# Nidhi Nikam. Portfolio: What I bring to the table

One idea: a whole table sits in the centre. Scroll, and it slides to the corner and becomes a semicircle. Five plates orbit it. Each plate is a section. The active plate faces the content.

## Sections (plates)
1. About (The Mind)
2. Skills (The Mix)
3. Work (The Making)
4. Method (The Method)
5. Contact (The Meet)

## Run
Keep `index.html`, `style.css`, `script.js` in one folder. Open `index.html`. No build step, no JS libraries. Google Fonts (Instrument Serif, Inter) load online, with system fallbacks.

## Fill in
Search for `[ADD:` in `index.html` (graduating year, certificate dates, project screenshots). Then edit `CONFIG` at the top of `script.js`:

```js
var CONFIG={email:'',linkedin:'',github:'',resume:'',photo:''};
```
Empty values show as a note or hide themselves. Photo goes in the centre of the table.

Projects: in `index.html`, each `article.work` has `data-img`, `data-gh`, `data-demo`. Buttons appear only when filled.

## Use
- Scroll, click a plate, press Left/Right arrows.
- "Plain view" button stacks everything as a normal page. It is also the default without JavaScript.
- Reduced-motion setting is respected.
- Mobile: table docks at the top as a semicircle, content below.

## Palette
Ivory, ink, one terracotta accent. Edit tokens at the top of `style.css`.
