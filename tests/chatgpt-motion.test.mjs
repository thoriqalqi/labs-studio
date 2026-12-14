import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
let server, parse, prompt;
before(async () => {
  server = await createServer({ configFile: false, server: { middlewareMode: true, ws: false } });
  const m = await server.ssrLoadModule('/src/home/chatgpt-motion.js');
  parse = m.parseChatGPTMotion;
  prompt = m.CHATGPT_PROMPT;
});
after(async () => { await server?.close(); });
const input = () => JSON.parse(prompt.split('\n').find(s => s.startsWith('{')));
test('contoh prompt jadi proyek portrait, keyframe memakai persentase studio', () => {
  const x = input();
  const doc = parse(JSON.stringify({ ...x, id: 'jangan-timpa' }), 'm-baru');
  assert.equal(doc.id, 'm-baru');
  assert.equal(doc.type, 'motion');
  assert.equal(doc.comp.width, 1080);
  assert.equal(doc.comp.height, 1920);
  assert.equal(doc.layers[0].keys.opacity[1].v, 100);
  assert.equal(doc.layers[0].anim.in.preset, 'none');
});
test('menerima blok JSON dan mempertahankan urutan layer', () => {
  const x = input();
  x.layers.push({ type: 'shape', start: 0, duration: 5, props: { shape: 'ellipse', fill: '#101010', w: 500, h: 320 } });
  const doc = parse('\x60\x60\x60json\n' + JSON.stringify(x) + '\n\x60\x60\x60', 'm-shape');
  assert.deepEqual(doc.layers.map(l => l.type), ['text', 'shape']);
});
test('menolak URL, tipe eksternal, field prototipe, dan waktu di luar durasi', () => {
  for (const edit of [
    x => { x.layers[0].props.url = 'https://example.test/foto.png'; },
    x => { x.layers[0].type = 'image'; },
    x => { x.layers[0].props = JSON.parse('{"text":"Halo","__proto__":{}}'); },
    x => { x.layers[0].duration = 6; },
    x => { x.layers[0].keys.opacity[1].t = 6; },
    x => { x.layers[0].keys.opacity[1].t = 0; },
    x => { x.size = 'constructor'; },
    x => { x.layers[0].keys.opacity[1].v = 120; },
  ]) {
    const x = input();edit(x);
    assert.throws(() => parse(JSON.stringify(x), 'm-no'), TypeError);
  }
  assert.throws(() => parse(' '.repeat(48001), 'm-no'), TypeError);
});
