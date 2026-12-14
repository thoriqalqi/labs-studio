// ChatGPT hanya menghasilkan data. Studio tidak menjalankan kode atau memuat URL dari jawaban.
import { newLayer, newMotionDoc, SIZES } from '../motion/doc.js';

const MAX_INPUT = 48_000;
const PROP = {
  text: { text: 'copy', font: ['Geist', 'Inter', 'Instrument Serif'], size: [8, 500], boxWidth: [40, 3840], color: 'color', align: ['left', 'center', 'right'], weight: [300, 800] },
  shape: { shape: ['rect', 'ellipse', 'triangle', 'line'], w: [1, 3840], h: [1, 3840], radius: [0, 500], fill: 'color', strokeWidth: [0, 60], strokeColor: 'color' },
};
const COMMON = { x: [-3840, 7680], y: [-3840, 7680], opacity: [0, 100], scale: [5, 800], rotation: [-1080, 1080] };
const EASE = ['linear', 'easeInOut', 'easeOut', 'easeIn', 'hold'];
const own = (obj, k) => Object.hasOwn(obj, k);
const obj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const num = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
const hex = (s) => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s);
const schemaError = () => new TypeError('Format draft tidak didukung. Pakai prompt dari Labs Studio.');

function valid(value, rule) {
  if (rule === 'color') return hex(value);
  if (rule === 'copy') return typeof value === 'string' && value.length <= 320;
  return rule && (typeof rule[0] === 'number' ? num(value, ...rule) : rule.includes(value));
}

export const CHATGPT_PROMPT = `Buat satu draft video untuk Labs Studio. Brief: [isi ide, gaya, durasi, dan format di sini].
Balas hanya satu objek JSON yang valid, tanpa kode atau URL. Contoh:
{"version":1,"name":"Judul pendek","size":"portrait","duration":5,"background":"#15121f","layers":[{"type":"text","start":0,"duration":5,"props":{"text":"Halo, dunia.","font":"Geist","size":94,"boxWidth":900,"color":"#fff5dd","x":540,"y":960},"keys":{"opacity":[{"t":0,"v":0,"ease":"linear"},{"t":0.5,"v":100,"ease":"easeOut"}]}}]}
Gunakan size portrait (1080×1920), landscape (1920×1080), square (1080×1080), atau feed (1080×1350). Durasi 1–90 detik, maksimum 24 layer. Layer pertama paling depan; start dan duration dalam detik, tidak melewati durasi komposisi. Atur koordinat x/y berdasarkan piksel komposisi, posisi adalah titik tengah layer.
Tipe text: props text, font (Geist/Inter/Instrument Serif), size, boxWidth, color, align (left/center/right), weight. Tipe shape: props shape (rect/ellipse/triangle/line), w, h, fill, radius, strokeWidth, strokeColor. Keduanya boleh pakai x, y, opacity (0–100), scale (100 = ukuran asli), rotation (derajat).
Keyframe opsional hanya untuk x, y, opacity, scale dan rotation. t relatif ke awal layer, v angka, ease linear/easeInOut/easeOut/easeIn/hold. Maksimal 24 titik per properti. Warna selalu #RRGGBB. Buat dengan teks dan bentuk saja, tanpa embedded assets.`;

export function parseChatGPTMotion(raw, id) {
  if (typeof raw !== 'string' || raw.length > MAX_INPUT) throw schemaError();
  const src = raw.trim().replace(/^```(?:json)?\s*\n([\s\S]*?)\n```$/i, '$1');
  let data;
  try { data = JSON.parse(src); } catch { throw schemaError(); }
  if (!obj(data) || data.version !== 1 || typeof data.name !== 'string' || !data.name.trim() || data.name.length > 90 ||
      !own(SIZES, data.size) || !num(data.duration, 1, 90) || !hex(data.background) ||
      !Array.isArray(data.layers) || !num(data.layers.length, 1, 24)) throw schemaError();
  const doc = newMotionDoc({ id, name: data.name.trim(), size: data.size, duration: data.duration, background: data.background });
  for (const l of data.layers) {
    if (!obj(l) || !own(PROP, l.type) || !num(l.start, 0, data.duration) ||
        !num(l.duration, .05, data.duration) || l.start + l.duration > data.duration + 1e-6 || !obj(l.props)) throw schemaError();
    const props = {};
    const rules = { ...COMMON, ...PROP[l.type] };
    if (l.type === 'text' && !valid(l.props.text, 'copy')) throw schemaError();
    for (const [k, v] of Object.entries(l.props)) {
      if (!own(rules, k) || !valid(v, rules[k])) throw schemaError();
      props[k] = v;
    }
    const keys = {};
    if (l.keys !== undefined && !obj(l.keys)) throw schemaError();
    for (const [k, seq] of Object.entries(l.keys || {})) {
      if (!own(COMMON, k) || !Array.isArray(seq) || !num(seq.length, 1, 24)) throw schemaError();
      const keyframes = seq.map((f) => {
        if (!obj(f) || !num(f.t, 0, l.duration) || !valid(f.v, COMMON[k]) || !EASE.includes(f.ease ?? 'linear')) throw schemaError();
        return { t: f.t, v: f.v, ease: f.ease ?? 'linear' };
      }).sort((a, b) => a.t - b.t);
      if (keyframes.some((f, i) => i && f.t === keyframes[i - 1].t)) throw schemaError();
      keys[k] = keyframes;
    }
    doc.layers.push(newLayer(l.type, doc.comp, {
      start: l.start, dur: l.duration, props, keys,
      anim: { in: { preset: 'none', dur: 0 }, out: { preset: 'none', dur: 0 } }
    }));
  }
  return doc;
}
