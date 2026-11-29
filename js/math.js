// math.js — hiển thị công thức Toán bằng HTML + CSS (thay cho KaTeX: vài KB, không cần font, chạy offline).
// Hỗ trợ những lệnh app dùng: \frac \sqrt \sqrt[n] \hat \vec \overline \sys{}{} \sysc{}{}{} \bor{}{} \text
// ^{} _{} (có chồng chỉ số trên/dưới: C_{5}^{2}, \int_{0}^{1}), \lim_{x \to 2}, \sin \cos \log \ln ... và các ký hiệu.
const SYM = { le: '≤', ge: '≥', ne: '≠', Rightarrow: '⇒', Leftrightarrow: '⇔', approx: '≈', in: '∈', notin: '∉', perp: '⊥',
  parallel: '∥', sim: '∽', angle: '∠', circ: '°', Delta: 'Δ', alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', pi: 'π',
  varphi: 'φ', theta: 'θ', lambda: 'λ', mu: 'μ', sigma: 'σ', omega: 'ω', Omega: 'Ω', triangle: '△', infty: '∞', to: '→',
  mid: '|', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ', subset: '⊂', supset: '⊃', cap: '∩', cup: '∪', varnothing: '∅', emptyset: '∅',
  forall: '∀', exists: '∃', neg: '¬', setminus: '∖', ldots: '…', cdots: '⋯', prime: '′', int: '∫', sum: 'Σ', bot: '⊥' };
const BIN = { cdot: '·', times: '×', div: ':', pm: '±', mp: '∓' };
const FN = ['sin', 'cos', 'tan', 'cot', 'log', 'ln', 'max', 'min', 'exp'];
const REL = '=<>≤≥≠⇒⇔≈∈∉⊂⊃→';
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function parse(s) {
  let i = 0;
  const sp = () => { while (s[i] === ' ') i++; };
  const raw = () => { // đọc {…} nguyên văn
    sp();
    if (s[i] !== '{') return esc(s[i++] || '');
    let depth = 0, out = '';
    for (i++; i < s.length; i++) { if (s[i] === '{') depth++; else if (s[i] === '}' && !depth--) break; out += s[i]; }
    i++; return esc(out);
  };
  const group = () => {
    sp();
    if (s[i] === '{') { i++; const out = seq('}'); i++; return out; }
    return atom();
  };
  /** Chỉ số sau một ký hiệu: _a, ^b hoặc cả hai (chồng lên nhau). */
  const scripts = (base) => {
    let sub = null, sup = null;
    for (;;) {
      if (s[i] === '_' && sub == null) { i++; sub = group(); continue; }
      if (s[i] === '^' && sup == null) { i++; sup = group(); continue; }
      break;
    }
    if (sub != null && sup != null) return `${base}<span class="m-ss"><span>${sup}</span><span>${sub}</span></span>`;
    if (sub != null) return `${base}<sub>${sub}</sub>`;
    if (sup != null) return `${base}<sup>${sup}</sup>`;
    return base;
  };
  const atom = () => {
    const c = s[i];
    if (c === '\\') {
      const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); i += m[0].length;
      const n = m[1];
      if (n === 'frac' || n === 'dfrac') { const a = group(), b = group(); return `<span class="m-frac"><span>${a}</span><span>${b}</span></span>`; }
      if (n === 'sqrt') {
        sp(); let idx = '';
        if (s[i] === '[') { const j = s.indexOf(']', i); idx = esc(s.slice(i + 1, j)); i = j + 1; }
        return `<span class="m-sqrt"><span class="m-rad">${idx ? `<sup class="m-idx">${idx}</sup>` : ''}√</span><span class="m-rc">${group()}</span></span>`;
      }
      if (n === 'sqrt3') return `<span class="m-sqrt"><span class="m-rad"><sup class="m-idx">3</sup>√</span><span class="m-rc">${group()}</span></span>`;
      if (n === 'hat' || n === 'widehat') return `<span class="m-hat">${group()}</span>`;
      if (n === 'vec' || n === 'overrightarrow') return `<span class="m-vec">${group()}</span>`;
      if (n === 'overline') return `<span class="m-ov">${group()}</span>`;
      if (n === 'sys') { const a = group(), b = group(); return `<span class="m-sys"><span class="m-br">{</span><span class="m-rows"><span>${a}</span><span>${b}</span></span></span>`; }
      if (n === 'sysc') { const a = group(), b = group(), c3 = group(); return `<span class="m-sys"><span class="m-br m-br3">{</span><span class="m-rows"><span>${a}</span><span>${b}</span><span>${c3}</span></span></span>`; }
      if (n === 'bor') { const a = group(), b = group(); return `<span class="m-sys"><span class="m-br m-sq">[</span><span class="m-rows"><span>${a}</span><span>${b}</span></span></span>`; }
      if (n === 'text') return `<span class="m-tx">${raw()}</span>`;
      if (n === 'lim') {
        if (s[i] === '_') { i++; const u = group(); return `<span class="m-lim"><span>lim</span><span>${u}</span></span>`; }
        return '<span class="m-fn">lim</span>';
      }
      if (n === 'int') return scripts('<span class="m-int">∫</span>');
      if (n === 'sum') return scripts('<span class="m-int">Σ</span>');
      if (n === 'big') { sp(); const ch = s[i++]; return `<span class="m-big">${esc(ch)}</span>`; }
      if (n === ',' || n === ' ' || n === ';') return '<span class="m-sp"></span>';
      if (FN.includes(n)) return scripts(`<span class="m-fn">${n}</span>`);
      if (n in BIN) return `<span class="m-bin">${BIN[n]}</span>`;
      if (n in SYM) return REL.includes(SYM[n]) ? `<span class="m-op">${SYM[n]}</span>` : SYM[n];
      if (n === 'left' || n === 'right') return '';
      if (n === '{' || n === '}') return n;
      return esc(n);
    }
    i++;
    if (c === '^') return `<sup>${group()}</sup>`;
    if (c === '_') return `<sub>${group()}</sub>`;
    if (/[a-zA-Z]/.test(c)) return `<i>${c}</i>`;
    if (c === "'") return '′';
    return esc(c);
  };
  const seq = (end) => {
    let out = '', operand = false;
    while (i < s.length && s[i] !== end) {
      const c = s[i];
      if (c === ' ') { i++; continue; }
      if (c === '+' || c === '-') { // dấu cộng/trừ: có khoảng cách nếu là phép toán hai ngôi
        i++; const ch = c === '-' ? '−' : '+';
        out += operand ? `<span class="m-bin">${ch}</span>` : ch; operand = false; continue;
      }
      if (c === ':') { i++; out += '<span class="m-bin">:</span>'; operand = false; continue; }
      if (REL.includes(c)) { i++; out += `<span class="m-op">${esc(c)}</span>`; operand = false; continue; }
      if (c === '(' || c === '[') { i++; out += c; operand = false; continue; }
      if (c === '|') { i++; out += '|'; continue; } // trị tuyệt đối: |−2| (dấu − sau | mở là dấu âm)
      if (c === ',' && /\d$/.test(out) && /[\d(]/.test(s[i + 1] || '')) { i++; out += ','; continue; } // dấu phẩy thập phân: 2,5 · 0,(3)
      if (c === ';' || c === ',') { i++; out += c + ' '; operand = false; continue; }
      if (c === '^' || c === '_') { out = attach(out); continue; }
      const h = atom();
      operand = !/^<span class="m-(op|bin)"/.test(h);
      out += h;
    }
    return out;
  };
  /** Chỉ số đứng sau ký hiệu thường (x_1^2): gắn vào phần tử cuối cùng. */
  const attach = (out) => scripts(out);
  return seq();
}

/** Một công thức (không có dấu $). */
export const tex = (s) => `<span class="m">${parse(String(s))}</span>`;

/** Chữ thường xen công thức trong $...$ → HTML. */
export const rich = (t) => String(t).split(/\$([^$]+)\$/).map((p, k) => (k % 2 ? tex(p) : esc(p).replace(/\n/g, '<br>'))).join('');

/** Bỏ ký hiệu TeX để lưu vào Google Sheet dạng chữ thường. */
export function plain(t) {
  let s = String(t).replace(/\$/g, '').replace(/\\left|\\right/g, '').replace(/\^\\circ/g, '°')
    .replace(/\\\{/g, '\u0001').replace(/\\\}/g, '\u0002').replace(/\\%/g, '%').replace(/\\big/g, '');
  for (let k = 0; k < 3; k++) { // lặp vài lần cho lệnh lồng nhau
    s = s.replace(/\^\{([^{}]*)\}/g, (m, x) => (x.length === 1 ? '^' + x : `^(${x})`)).replace(/_\{([^{}]*)\}/g, '_$1')
      .replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)')
      .replace(/\\sqrt\[([^\]]*)\]\{([^{}]*)\}/g, '$1√($2)')
      .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
      .replace(/\\(?:hat|widehat)\{([^{}]*)\}/g, '∠$1')
      .replace(/\\(?:vec|overrightarrow)\{([^{}]*)\}/g, 'vec($1)')
      .replace(/\\overline\{([^{}]*)\}/g, '$1')
      .replace(/\\sysc\{([^{}]*)\}\{([^{}]*)\}\{([^{}]*)\}/g, '{ $1 ; $2 ; $3 }')
      .replace(/\\sys\{([^{}]*)\}\{([^{}]*)\}/g, '{ $1 ; $2 }')
      .replace(/\\bor\{([^{}]*)\}\{([^{}]*)\}/g, '[ $1 hoặc $2 ]')
      .replace(/\\text\{([^{}]*)\}/g, '$1');
  }
  return s.replace(/\\([a-zA-Z]+)/g, (m, n) => BIN[n] || SYM[n] || n)
    .replace(/[{}]/g, '').replace(/\u0001/g, '{').replace(/\u0002/g, '}').replace(/\s+/g, ' ').trim();
}
