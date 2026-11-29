// g11.js — các dạng bài Toán 11 (SGK Kết nối tri thức với cuộc sống), mỗi dạng 3 mức: 1 dễ → 3 khó.
import { ri, pick, nz, gcd, shuffle, fr, p, deg, terms, poly, mc, txt, cf, dc, range, sum, rad, sqf, iv, INF, NINF } from './core.js';

const D = (v) => `$${deg(v)}$`;
/** nπ/d tối giản: rp(2, 3) = \frac{2\pi}{3}, rp(-1, 6) = -\frac{\pi}{6} */
const rp = (n, d = 1) => {
  if (n === 0) return '0';
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d); n /= g; d /= g;
  const num = (Math.abs(n) === 1 ? '' : Math.abs(n)) + '\\pi';
  return (n < 0 ? '-' : '') + (d === 1 ? num : `\\frac{${num}}{${d}}`);
};
/** Chu kì k2π/m: m = 1 → k2π, 2 → kπ, 3 → \frac{k2π}{3} */
const kper = (m) => { const g = gcd(2, m), n = 2 / g, d = m / g, num = n === 1 ? 'k\\pi' : 'k2\\pi'; return d === 1 ? num : `\\frac{${num}}{${d}}`; };
const plus = (a, b) => (b.startsWith('-') ? `${a} - ${b.slice(1)}` : `${a} + ${b}`);
const KZ = ' \\; (k \\in \\Z)';
/** c·a·√n / d với a là chữ (độ dài cạnh): sa(1, 6, 3) = \frac{a\sqrt{6}}{3} */
const sa = (c, n, d = 1) => {
  const [k, m] = sqf(n); let C = c * k; const g = gcd(C, d) || 1; C /= g; d /= g;
  const num = `${C === 1 ? '' : C}a${m === 1 ? '' : `\\sqrt{${m}}`}`;
  return d === 1 ? num : `\\frac{${num}}{${d}}`;
};
const sq2 = (x) => (Number.isInteger(x) ? String(x) : String(+x.toFixed(4)).replace('.', ','));
const r2 = (v) => String(Math.round(v * 100) / 100).replace('.', ','); // làm tròn 2 chữ số

/* ===================== CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC ===================== */
// Bài 1. Giá trị lượng giác của góc lượng giác
function goclg(lv) {
  if (lv === 1) {
    const k = ri(1, 24), dg = 15 * k, r = rp(k, 12);
    if (Math.random() < 0.5) return mc(`Đổi số đo góc $${deg(dg)}$ sang radian.`, r, [rp(k, 6), rp(k, 24), rp(12, k), rp(k + 1, 12)],
      `$1^\\circ = \\frac{\\pi}{180}$ rad nên $${deg(dg)} = \\frac{${dg}\\pi}{180} = ${r}$.`);
    return mc(`Đổi số đo góc $${r}$ (rad) sang độ.`, dg, [dg / 2, 2 * dg, 180 - dg || 360, dg + 15], `$\\pi$ rad $= 180^\\circ$ nên $${r} = ${fr(k, 12)} \\cdot 180^\\circ = ${deg(dg)}$.`, null, D);
  }
  if (lv === 2) {
    const R = ri(2, 12), [n, d] = pick([[1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [3, 2]]), dg = (180 * n) / d;
    return mc(`Một cung tròn có số đo $${deg(dg)}$ trên đường tròn bán kính $${R}$ cm. Độ dài cung tròn đó là`, `$${rp(R * n, d)}$ cm`,
      [`$${R * dg}$ cm`, `$${rp(n, d * R)}$ cm`, `$${rp(2 * R * n, d)}$ cm`, `$${rp(R * n, 2 * d)}$ cm`],
      `Đổi $${deg(dg)} = ${rp(n, d)}$ rad. Độ dài cung $l = R\\alpha = ${R} \\cdot ${rp(n, d)} = ${rp(R * n, d)}$ (cm).`, null, txt);
  }
  const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]]), q = pick([2, 3, 4]);
  const sS = q <= 2 ? 1 : -1, sC = q === 2 || q === 3 ? -1 : 1, I = { 2: `\\frac{\\pi}{2} < \\alpha < \\pi`, 3: `\\pi < \\alpha < \\frac{3\\pi}{2}`, 4: `\\frac{3\\pi}{2} < \\alpha < 2\\pi` }[q];
  if (Math.random() < 0.5) return mc(`Cho $\\sin \\alpha = ${fr(sS * a, c)}$ với $${I}$. Tính $\\cos \\alpha$.`, fr(sC * b, c), [fr(-sC * b, c), fr(sC * a, c), fr(sS * a, b), fr(b, a)],
    `$\\cos^2 \\alpha = 1 - \\sin^2 \\alpha = ${fr(b * b, c * c)}$. Góc $\\alpha$ thuộc góc phần tư thứ ${['', 'I', 'II', 'III', 'IV'][q]} nên $\\cos \\alpha ${sC > 0 ? '> 0' : '< 0'}$, do đó $\\cos \\alpha = ${fr(sC * b, c)}$.`);
  return mc(`Cho $\\cos \\alpha = ${fr(sC * b, c)}$ với $${I}$. Tính $\\tan \\alpha$.`, fr(sS * sC * a, b), [fr(-sS * sC * a, b), fr(sS * sC * b, a), fr(sS * a, c), fr(sC * a, c)],
    `$\\sin^2 \\alpha = 1 - \\cos^2 \\alpha = ${fr(a * a, c * c)}$; ở góc phần tư thứ ${['', 'I', 'II', 'III', 'IV'][q]} thì $\\sin \\alpha = ${fr(sS * a, c)}$. $\\tan \\alpha = \\frac{\\sin \\alpha}{\\cos \\alpha} = ${fr(sS * sC * a, b)}$.`);
}

// Bài 2. Công thức lượng giác
function ctlg(lv) {
  if (lv === 1) {
    const A = '\\frac{\\sqrt{6} + \\sqrt{2}}{4}', B = '\\frac{\\sqrt{6} - \\sqrt{2}}{4}', nA = '-\\frac{\\sqrt{6} + \\sqrt{2}}{4}', nB = '\\frac{\\sqrt{2} - \\sqrt{6}}{4}';
    const T = [['\\sin 15^\\circ', B, '\\sin(45^\\circ - 30^\\circ) = \\sin 45^\\circ \\cos 30^\\circ - \\cos 45^\\circ \\sin 30^\\circ'],
      ['\\cos 15^\\circ', A, '\\cos(45^\\circ - 30^\\circ) = \\cos 45^\\circ \\cos 30^\\circ + \\sin 45^\\circ \\sin 30^\\circ'],
      ['\\sin 75^\\circ', A, '\\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ \\cos 30^\\circ + \\cos 45^\\circ \\sin 30^\\circ'],
      ['\\cos 75^\\circ', B, '\\cos(45^\\circ + 30^\\circ) = \\cos 45^\\circ \\cos 30^\\circ - \\sin 45^\\circ \\sin 30^\\circ'],
      ['\\cos 105^\\circ', nB, '\\cos(60^\\circ + 45^\\circ) = \\cos 60^\\circ \\cos 45^\\circ - \\sin 60^\\circ \\sin 45^\\circ'],
      ['\\sin 105^\\circ', A, '\\sin(60^\\circ + 45^\\circ) = \\sin 60^\\circ \\cos 45^\\circ + \\cos 60^\\circ \\sin 45^\\circ']];
    const [e, ans, how] = pick(T);
    return mc(`Giá trị của $${e}$ bằng`, ans, [A, B, nA, nB, '\\frac{\\sqrt{3}}{2}'].filter((x) => x !== ans), `$${e} = ${how} = ${ans}$.`);
  }
  if (lv === 2) {
    const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]]);
    if (Math.random() < 0.5) return mc(`Cho $\\sin \\alpha = ${fr(a, c)}$ với $0 < \\alpha < \\frac{\\pi}{2}$. Tính $\\sin 2\\alpha$.`, fr(2 * a * b, c * c), [fr(2 * a, c), fr(a * b, c * c), fr(b * b - a * a, c * c), fr(-2 * a * b, c * c)],
      `$\\cos \\alpha = \\sqrt{1 - ${fr(a * a, c * c)}} = ${fr(b, c)}$ (vì $\\cos \\alpha > 0$). $\\sin 2\\alpha = 2\\sin \\alpha \\cos \\alpha = 2 \\cdot ${fr(a, c)} \\cdot ${fr(b, c)} = ${fr(2 * a * b, c * c)}$.`);
    return mc(`Cho $\\sin \\alpha = ${fr(a, c)}$. Tính $\\cos 2\\alpha$.`, fr(c * c - 2 * a * a, c * c), [fr(2 * a * a - c * c, c * c), fr(2 * a * b, c * c), fr(c * c - a * a, c * c), fr(1 - 2 * a, c)],
      `$\\cos 2\\alpha = 1 - 2\\sin^2 \\alpha = 1 - 2 \\cdot ${fr(a * a, c * c)} = ${fr(c * c - 2 * a * a, c * c)}$.`);
  }
  if (Math.random() < 0.5) {
    const m = nz(-4, 4), n = nz(-4, 4); if (m * n === 1) throw new Error('lại');
    return mc(`Cho $\\tan a = ${m}$ và $\\tan b = ${n}$. Tính $\\tan(a + b)$.`, fr(m + n, 1 - m * n), [fr(m + n, 1 + m * n || 7), fr(m - n, 1 + m * n || 5), String(m + n), fr(m * n, 1 - m * n)],
      `$\\tan(a + b) = \\frac{\\tan a + \\tan b}{1 - \\tan a \\tan b} = \\frac{${m} + ${p(n)}}{1 - ${p(m * n)}} = ${fr(m + n, 1 - m * n)}$.`);
  }
  const [a1, b1, c1] = pick([[3, 4, 5], [4, 3, 5]]), [a2, b2, c2] = pick([[5, 12, 13], [12, 5, 13], [8, 15, 17]]); // sin x = a1/c1, cos y = b2/c2 (góc nhọn)
  const v = b1 * b2 - a1 * a2, w = b1 * b2 + a1 * a2;
  return mc(`Cho $x$, $y$ là các góc nhọn với $\\sin x = ${fr(a1, c1)}$ và $\\cos y = ${fr(b2, c2)}$. Tính $\\cos(x + y)$.`, fr(v, c1 * c2), [fr(w, c1 * c2), fr(-v, c1 * c2), fr(a1 * b2 + b1 * a2, c1 * c2), fr(b1 * b2, c1 * c2)],
    `$\\cos x = ${fr(b1, c1)}$, $\\sin y = ${fr(a2, c2)}$. $\\cos(x + y) = \\cos x \\cos y - \\sin x \\sin y = ${fr(b1 * b2, c1 * c2)} - ${fr(a1 * a2, c1 * c2)} = ${fr(v, c1 * c2)}$.`);
}

// Bài 3. Hàm số lượng giác
function hslg(lv) {
  if (lv === 1) {
    const k = nz(-5, 5), fn = pick(['sin', 'cos', 'tan']), T = fn === 'tan' ? rp(1, Math.abs(k)) : rp(2, Math.abs(k));
    const kk = k === 1 ? '' : k === -1 ? '-' : k, arg = k < 0 ? `(${kk}x)` : ` ${kk}x`;
    return mc(`Chu kì tuần hoàn của hàm số $y = \\${fn}${arg}$ là`, T, [fn === 'tan' ? rp(2, Math.abs(k)) : rp(1, Math.abs(k)), rp(2 * Math.abs(k), 1), rp(Math.abs(k), 2), Math.abs(k) === 1 ? rp(1, 2) : rp(2, 1)],
      `Hàm số $y = \\sin ax$, $y = \\cos ax$ có chu kì $\\frac{2\\pi}{|a|}$; hàm số $y = \\tan ax$ có chu kì $\\frac{\\pi}{|a|}$. Ở đây chu kì là $${T}$.`);
  }
  if (lv === 2) {
    const a = nz(-5, 5), b = ri(-5, 5), fn = pick(['sin', 'cos']), k = ri(1, 3), kk = k === 1 ? '' : k, E = `y = ${terms([[a, `\\${fn} ${kk}x`], [b, '']])}`;
    const M = Math.abs(a) + b, m = -Math.abs(a) + b, t = ri(0, 2);
    if (t === 0) return mc(`Giá trị lớn nhất của hàm số $${E}$ là`, M, [a + b === M ? -a + b : a + b, Math.abs(a), m, M + 1], `Vì $-1 \\le \\${fn} ${kk}x \\le 1$ nên $${m} \\le y \\le ${M}$. Giá trị lớn nhất là $${M}$.`);
    if (t === 1) return mc(`Giá trị nhỏ nhất của hàm số $${E}$ là`, m, [M, -Math.abs(a), m - 1, b], `Vì $-1 \\le \\${fn} ${kk}x \\le 1$ nên $${m} \\le y \\le ${M}$. Giá trị nhỏ nhất là $${m}$.`);
    return mc(`Tập giá trị của hàm số $${E}$ là`, `[${m}; ${M}]`, ['[-1; 1]', `[${-Math.abs(a)}; ${Math.abs(a)}]`, `[${b - 1}; ${b + 1}]`, `(${m}; ${M})`],
      `$-1 \\le \\${fn} ${kk}x \\le 1 \\Rightarrow ${m} \\le y \\le ${M}$ nên tập giá trị là $[${m}; ${M}]$.`);
  }
  if (Math.random() < 0.5) {
    const T = [['y = \\tan x', '\\frac{\\pi}{2} + k\\pi', 'cos x ≠ 0'], ['y = \\cot x', 'k\\pi', 'sin x ≠ 0'], ['y = \\frac{1}{\\sin x}', 'k\\pi', 'sin x ≠ 0'],
      ['y = \\frac{1}{\\cos x - 1}', 'k2\\pi', 'cos x ≠ 1'], ['y = \\frac{1}{\\sin x - 1}', '\\frac{\\pi}{2} + k2\\pi', 'sin x ≠ 1'], ['y = \\frac{2}{\\cos x}', '\\frac{\\pi}{2} + k\\pi', 'cos x ≠ 0']];
    const [e, ex, why] = pick(T), Dset = (z) => `D = \\R \\setminus \\{${z} \\mid k \\in \\Z\\}`;
    return mc(`Tập xác định của hàm số $${e}$ là`, Dset(ex), ['\\frac{\\pi}{2} + k\\pi', 'k\\pi', 'k2\\pi', '\\frac{\\pi}{2} + k2\\pi', '\\pi + k2\\pi'].filter((z) => z !== ex).slice(0, 3).map(Dset),
      `Hàm số xác định khi ${why.replace('x', '$x$').replace('cos', '$\\cos$').replace('sin', '$\\sin$')}, tức là $x \\ne ${ex}$ $(k \\in \\Z)$.`);
  }
  const even = Math.random() < 0.5, E = ['y = \\cos x', 'y = x \\sin x', 'y = x^2 + \\cos x', 'y = |\\sin x|', 'y = \\cos 2x - 1'], O = ['y = \\sin x', 'y = \\tan x', 'y = x \\cos x', 'y = \\sin x + x', 'y = \\sin 2x'];
  const N = ['y = \\sin x + \\cos x', 'y = \\sin x + 1', 'y = x + \\cos x', 'y = \\cos x - x'];
  return mc(`Hàm số nào sau đây là hàm số ${even ? 'chẵn' : 'lẻ'}?`, pick(even ? E : O), shuffle((even ? O : E).slice(0, 2).concat(N)).slice(0, 3),
    `Hàm số $f$ chẵn nếu $f(-x) = f(x)$, lẻ nếu $f(-x) = -f(x)$ với mọi $x$ thuộc tập xác định. Nhớ: $\\cos(-x) = \\cos x$; $\\sin(-x) = -\\sin x$; $\\tan(-x) = -\\tan x$. Hàm như $\\sin x + \\cos x$ không chẵn cũng không lẻ.`);
}

// Bài 4. Phương trình lượng giác cơ bản
const SPEC = { // α theo π/12 → [sin α dạng TeX, cos α]
  2: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'], 3: ['\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{2}}{2}'], 4: ['\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'],
  8: ['\\frac{\\sqrt{3}}{2}', '-\\frac{1}{2}'], 9: ['\\frac{\\sqrt{2}}{2}', '-\\frac{\\sqrt{2}}{2}'], 10: ['\\frac{1}{2}', '-\\frac{\\sqrt{3}}{2}'],
};
const negT = (s) => (s.startsWith('-') ? s.slice(1) : '-' + s);
function ptlg(lv) {
  if (lv < 3) {
    const fn = pick(['sin', 'cos', 'tan']);
    let sol, val, fams;
    if (fn === 'sin') { const k = pick([2, 3, 4]), s = pick([1, -1]); val = s > 0 ? SPEC[k][0] : negT(SPEC[k][0]); const a = s * k; sol = [rp(a, 12), rp(12 - a, 12)]; fams = [[a / 12, 2], [(12 - a) / 12, 2]]; }
    else if (fn === 'cos') { const k = pick([2, 3, 4, 8, 9, 10]); val = SPEC[k][1]; sol = [rp(k, 12)]; fams = [[k / 12, 2], [-k / 12, 2]]; }
    else { const k = pick([2, 3, 4]), s = pick([1, -1]); val = s > 0 ? ['\\frac{\\sqrt{3}}{3}', '1', '\\sqrt{3}'][k - 2] : ['-\\frac{\\sqrt{3}}{3}', '-1', '-\\sqrt{3}'][k - 2]; sol = [rp(s * k, 12)]; fams = [[(s * k) / 12, 1]]; }
    if (lv === 1) {
      const A = fn === 'sin' ? `\\bor{x = ${plus(sol[0], 'k2\\pi')}}{x = ${plus(sol[1], 'k2\\pi')}}` : fn === 'cos' ? `x = \\pm ${sol[0]} + k2\\pi` : `x = ${plus(sol[0], 'k\\pi')}`;
      const W = fn === 'sin' ? [`x = \\pm ${sol[0]} + k2\\pi`, `\\bor{x = ${plus(sol[0], 'k\\pi')}}{x = ${plus(sol[1], 'k\\pi')}}`, `x = ${plus(sol[0], 'k\\pi')}`]
        : fn === 'cos' ? [`\\bor{x = ${plus(sol[0], 'k2\\pi')}}{x = ${plus(rp(12 - (12 * fams[0][0]), 12), 'k2\\pi')}}`, `x = \\pm ${sol[0]} + k\\pi`, `x = ${plus(sol[0], 'k2\\pi')}`]
          : [`x = ${plus(sol[0], 'k2\\pi')}`, `x = \\pm ${sol[0]} + k\\pi`, `x = ${plus(negT(sol[0]), 'k\\pi')}`];
      return mc(`Nghiệm của phương trình $\\${fn} x = ${val}$ là`, A + KZ, W.map((w) => w + KZ),
        fn === 'sin' ? `$\\sin x = \\sin ${sol[0]} \\Leftrightarrow x = ${sol[0]} + k2\\pi$ hoặc $x = \\pi - (${sol[0]}) + k2\\pi = ${sol[1]} + k2\\pi$.`
          : fn === 'cos' ? `$\\cos x = \\cos ${sol[0]} \\Leftrightarrow x = \\pm ${sol[0]} + k2\\pi$.` : `$\\tan x = \\tan ${sol[0]} \\Leftrightarrow x = ${sol[0]} + k\\pi$.`);
    }
    const L = pick([1, 2, 3, 4]); let cnt = 0;
    for (const [a, per] of fams) for (let k = -10; k <= 10; k++) { const x = a + per * k; if (x >= -1e-9 && x <= L + 1e-9) cnt++; }
    const dom = L === 1 ? '[0; \\pi]' : `[0; ${L}\\pi]`;
    return mc(`Số nghiệm của phương trình $\\${fn} x = ${val}$ trên đoạn $${dom}$ là`, cnt, [cnt + 1, cnt - 1 || cnt + 2, 2 * cnt, cnt + 2].filter((x) => x >= 0),
      `Các họ nghiệm: ${fams.map(([a, per]) => `$x = ${plus(rp(Math.round(a * 12), 12), per === 2 ? 'k2\\pi' : 'k\\pi')}$`).join('; ')}. Lần lượt cho $k$ nhận giá trị nguyên và giữ các nghiệm thuộc $${dom}$, được $${cnt}$ nghiệm.`);
  }
  const fn = pick(['sin', 'cos']), m = pick([1, 2, 3]), mx = m === 1 ? 'x' : `${m}x`;
  const T = { '\\frac{1}{2}': ['2', '- 1'], '\\frac{\\sqrt{2}}{2}': ['\\sqrt{2}', '- 1'], '\\frac{\\sqrt{3}}{2}': ['2', '- \\sqrt{3}'], '-\\frac{1}{2}': ['2', '+ 1'] };
  const val = pick(Object.keys(T)), [co, rest] = T[val];
  const k12 = { '\\frac{1}{2}': fn === 'sin' ? 2 : 4, '\\frac{\\sqrt{2}}{2}': 3, '\\frac{\\sqrt{3}}{2}': fn === 'sin' ? 4 : 2, '-\\frac{1}{2}': fn === 'sin' ? -2 : 8 }[val];
  const P = kper(m), a1 = rp(k12, 12 * m), a2 = rp(12 - k12, 12 * m);
  const ans = fn === 'sin' ? `\\bor{x = ${plus(a1, P)}}{x = ${plus(a2, P)}}` : `x = \\pm ${a1} + ${P}`;
  const W = fn === 'sin' ? [`\\bor{x = ${plus(rp(k12, 12), P)}}{x = ${plus(rp(12 - k12, 12), P)}}`, `x = \\pm ${a1} + ${P}`, `\\bor{x = ${plus(a1, 'k2\\pi')}}{x = ${plus(a2, 'k2\\pi')}}`]
    : [`x = \\pm ${rp(k12, 12)} + ${P}`, `\\bor{x = ${plus(a1, P)}}{x = ${plus(rp(12 - k12, 12 * m), P)}}`, `x = \\pm ${a1} + k2\\pi`];
  if (m === 1) { // tránh phương án trùng đáp án khi không có hệ số trước x
    W[0] = fn === 'sin' ? `\\bor{x = ${plus(a1, 'k\\pi')}}{x = ${plus(a2, 'k\\pi')}}` : `x = \\pm ${a1} + k\\pi`;
    W[2] = fn === 'sin' ? `x = ${plus(a1, 'k\\pi')}` : `x = ${plus(a1, 'k2\\pi')}`;
  }
  return mc(`Giải phương trình $${co}\\${fn} ${mx} ${rest} = 0$.`, ans + KZ, W.map((w) => w + KZ),
    `$\\Leftrightarrow \\${fn} ${mx} = ${val} = \\${fn} ${rp(k12, 12)}$ ${fn === 'sin' ? `$\\Leftrightarrow ${mx} = ${plus(rp(k12, 12), 'k2\\pi')}$ hoặc $${mx} = ${plus(rp(12 - k12, 12), 'k2\\pi')}$` : `$\\Leftrightarrow ${mx} = \\pm ${rp(k12, 12)} + k2\\pi$`}${m > 1 ? `; chia hai vế cho $${m}$` : ''}. Vậy $${ans}$.`);
}

/* ===================== CHƯƠNG II. DÃY SỐ. CẤP SỐ CỘNG VÀ CẤP SỐ NHÂN ===================== */
// Bài 5. Dãy số
function dayso(lv) {
  if (lv === 1) {
    const k = ri(2, 8);
    if (Math.random() < 0.5) { const a = nz(-3, 3), b = ri(-5, 5), c = ri(-5, 5), u = a * k * k + b * k + c;
      return mc(`Cho dãy số $(u_n)$ với $u_n = ${poly([a, b, c], 'n')}$. Số hạng $u_{${k}}$ bằng`, u, [a * k + b * k + c, a * (k + 1) ** 2 + b * (k + 1) + c, -u, u + a],
        `$u_{${k}} = ${a} \\cdot ${k}^2 + ${p(b)} \\cdot ${k} + ${p(c)} = ${u}$.`); }
    const a = ri(1, 5), b = ri(-4, 4), c = ri(1, 3), d = ri(1, 4);
    return mc(`Cho dãy số $(u_n)$ với $u_n = \\frac{${poly([a, b], 'n')}}{${poly([c, d], 'n')}}$. Số hạng $u_{${k}}$ bằng`, fr(a * k + b, c * k + d), [fr(a * k + b, c * k), fr(a + b, c + d), fr(a * (k + 1) + b, c * (k + 1) + d), fr(c * k + d, a * k + b || 1)],
      `$u_{${k}} = \\frac{${a} \\cdot ${k} + ${p(b)}}{${c} \\cdot ${k} + ${d}} = ${fr(a * k + b, c * k + d)}$.`);
  }
  if (lv === 2) {
    const u1 = ri(-3, 5), m = pick([2, 3, -1, -2]), b = ri(-3, 3), k = 4, us = [u1];
    for (let i = 1; i < k; i++) us.push(m * us[i - 1] + b);
    return mc(`Cho dãy số $(u_n)$ xác định bởi $u_1 = ${u1}$ và $u_{n + 1} = ${terms([[m, 'u_n'], [b, '']])}$. Số hạng $u_{${k}}$ bằng`, us[k - 1], [us[k - 2], m * us[k - 1] + b, us[k - 1] + 1, us[k - 1] - b],
      `$u_2 = ${us[1]}$, $u_3 = ${us[2]}$, $u_4 = ${us[3]}$.`);
  }
  const inc = Math.random() < 0.5, I = ['u_n = 2n + 1', 'u_n = \\frac{n}{n + 1}', 'u_n = 3^n', 'u_n = n^2 + 1', 'u_n = \\sqrt{n}'], Dd = ['u_n = \\frac{1}{n}', 'u_n = \\frac{n + 1}{n}', 'u_n = -n^2', 'u_n = \\left(\\frac{1}{2}\\right)^n', 'u_n = 5 - 2n'];
  const N = ['u_n = (-1)^n n', 'u_n = (-2)^n', 'u_n = \\sin \\frac{n\\pi}{2}'];
  return mc(`Dãy số nào sau đây là dãy số ${inc ? 'tăng' : 'giảm'}?`, `$${pick(inc ? I : Dd)}$`, shuffle((inc ? Dd : I).slice(0, 3).concat(N)).slice(0, 3).map((x) => `$${x}$`),
    `Xét hiệu $u_{n + 1} - u_n$: dãy tăng khi hiệu luôn dương, giảm khi hiệu luôn âm. Dãy có thừa số $(-1)^n$ hay $(-2)^n$ đổi dấu liên tục nên không tăng, không giảm.`, null, txt);
}

// Bài 6. Cấp số cộng
function csc(lv) {
  const u1 = ri(-10, 10), d = nz(-6, 6), u = (n) => u1 + (n - 1) * d, S = (n) => (n * (2 * u1 + (n - 1) * d)) / 2;
  if (lv === 1) {
    const n = ri(5, 30);
    return mc(`Cho cấp số cộng $(u_n)$ có $u_1 = ${u1}$ và công sai $d = ${d}$. Số hạng $u_{${n}}$ bằng`, u(n), [u1 + n * d, u1 * n + d, u(n) - u1, u1 + (n - 2) * d],
      `$u_n = u_1 + (n - 1)d = ${u1} + ${n - 1} \\cdot ${p(d)} = ${u(n)}$.`);
  }
  if (lv === 2) {
    const n = ri(6, 25);
    return mc(`Cho cấp số cộng có $u_1 = ${u1}$, $d = ${d}$. Tổng $${n}$ số hạng đầu $S_{${n}}$ bằng`, S(n), [n * (u1 + u(n)), (n * (u1 + u(n + 1))) / 2 === Math.round((n * (u1 + u(n + 1))) / 2) ? (n * (u1 + u(n + 1))) / 2 : S(n) + d, S(n - 1), n * u(n)],
      `$S_n = \\frac{n[2u_1 + (n - 1)d]}{2} = \\frac{${n}[2 \\cdot ${p(u1)} + ${n - 1} \\cdot ${p(d)}]}{2} = ${S(n)}$.`);
  }
  const a = ri(2, 6), b = ri(a + 2, 12), t = ri(0, 1);
  if (t === 0) return mc(`Cho cấp số cộng $(u_n)$ có $u_{${a}} = ${u(a)}$ và $u_{${b}} = ${u(b)}$. Công sai $d$ bằng`, d, [-d, d + 1, u(b) - u(a), d * 2],
    `$u_{${b}} - u_{${a}} = (${b} - ${a})d \\Rightarrow ${u(b) - u(a)} = ${b - a}d \\Rightarrow d = ${d}$.`, null, (v) => `$d = ${v}$`);
  return mc(`Cho cấp số cộng $(u_n)$ có $u_{${a}} = ${u(a)}$ và $u_{${b}} = ${u(b)}$. Số hạng đầu $u_1$ bằng`, u1, [u1 + d, u1 - d, u(a) - a * d, -u1],
    `$d = \\frac{u_{${b}} - u_{${a}}}{${b} - ${a}} = ${d}$; $u_1 = u_{${a}} - ${a - 1}d = ${u(a)} - ${p((a - 1) * d)} = ${u1}$.`, null, (v) => `$u_1 = ${v}$`);
}

// Bài 7. Cấp số nhân
function csn(lv) {
  const u1 = nz(-5, 5), q = pick([2, 3, -2, -3, 2]), u = (n) => u1 * q ** (n - 1);
  if (lv === 1) {
    const n = ri(3, 7);
    return mc(`Cho cấp số nhân $(u_n)$ có $u_1 = ${u1}$ và công bội $q = ${q}$. Số hạng $u_{${n}}$ bằng`, u(n), [u1 * q ** n, u1 + (n - 1) * q, -u(n), u1 * q * (n - 1)],
      `$u_n = u_1 q^{n - 1} = ${u1} \\cdot ${p(q)}^{${n - 1}} = ${u(n)}$.`);
  }
  if (lv === 2) {
    const n = ri(3, 7), S = (u1 * (q ** n - 1)) / (q - 1);
    return mc(`Cho cấp số nhân có $u_1 = ${u1}$, $q = ${q}$. Tổng $${n}$ số hạng đầu $S_{${n}}$ bằng`, S, [(u1 * (q ** (n + 1) - 1)) / (q - 1), u(n) * n, (u1 * (q ** n + 1)) / (q - 1) === Math.round((u1 * (q ** n + 1)) / (q - 1)) ? (u1 * (q ** n + 1)) / (q - 1) : S + 1, -S],
      `$S_n = u_1 \\cdot \\frac{q^n - 1}{q - 1} = ${u1} \\cdot \\frac{${p(q)}^{${n}} - 1}{${q} - 1} = ${S}$.`);
  }
  const a = 2, b = 5;
  if (Math.random() < 0.5) return mc(`Cho cấp số nhân $(u_n)$ có $u_${a} = ${u(a)}$ và $u_${b} = ${u(b)}$. Công bội $q$ bằng`, q, [-q, q * q, u(b) / u(a), q + 1], `$\\frac{u_5}{u_2} = q^3 = ${q ** 3} \\Rightarrow q = ${q}$.`, null, (v) => `$q = ${v}$`);
  return mc(`Cho cấp số nhân $(u_n)$ có $u_${a} = ${u(a)}$ và $u_${b} = ${u(b)}$. Số hạng $u_6$ bằng`, u(6), [u(5) * 2, -u(6), u(5) + u(2), u(7)],
    `$q^3 = \\frac{u_5}{u_2} = ${q ** 3} \\Rightarrow q = ${q}$; $u_6 = u_5 \\cdot q = ${u(5)} \\cdot ${p(q)} = ${u(6)}$.`);
}

/* ===================== CHƯƠNG III. MẪU SỐ LIỆU GHÉP NHÓM ===================== */
function groups(modeOK = false) {
  for (;;) {
    const h = pick([2, 4, 5, 10]), a0 = h * ri(0, 15), n = pick([20, 25, 40, 50]), k = 5;
    const cuts = range(1, n - 1); shuffle(cuts);
    const c = cuts.slice(0, k - 1).sort((x, y) => x - y), f = [c[0], ...c.slice(1).map((x, i) => x - c[i]), n - c[k - 2]];
    const mx = Math.max(...f), im = f.indexOf(mx);
    if (modeOK && (im === 0 || im === k - 1 || f.filter((x) => x === mx).length > 1)) continue;
    const L = range(0, k - 1).map((i) => a0 + i * h);
    return { h, n, f, L, im, label: L.map((l) => `[${l}; ${l + h})`), fig: { kind: 'table', data: { rows: [['Nhóm', ...L.map((l) => `[${l}; ${l + h})`)], ['Tần số', ...f.map(String)]] } } };
  }
}
// Bài 8. Mẫu số liệu ghép nhóm
function ghepnhom(lv) {
  const G = groups(), i = ri(0, 4);
  if (lv === 1) {
    const l = G.L[i], m = l + G.h / 2;
    return mc(`Thời gian (phút) làm bài của học sinh được cho trong bảng. Giá trị đại diện của nhóm $${G.label[i]}$ là`, sq2(m), [sq2(l), sq2(l + G.h), sq2(G.h), sq2(m + G.h)],
      `Giá trị đại diện của nhóm $[a; b)$ là $\\frac{a + b}{2} = \\frac{${l} + ${l + G.h}}{2} = ${sq2(m)}$.`, G.fig);
  }
  if (lv === 2) {
    if (Math.random() < 0.5) return mc('Cho mẫu số liệu ghép nhóm như bảng. Cỡ mẫu $n$ là', G.n, [G.n - G.f[0], Math.max(...G.f), 5, G.n + G.f[4]],
      `Cỡ mẫu bằng tổng các tần số: $n = ${G.f.join(' + ')} = ${G.n}$.`, G.fig);
    const cum = G.f.slice(0, i + 1).reduce((s, x) => s + x, 0);
    return mc(`Cho mẫu số liệu ghép nhóm như bảng. Tần số tích luỹ của nhóm $${G.label[i]}$ là`, cum, [G.f[i], cum - G.f[i] || cum + 1, G.n - cum || G.n, cum + G.f[(i + 1) % 5]],
      `Tần số tích luỹ của một nhóm bằng tổng tần số của nhóm đó và các nhóm đứng trước: $${G.f.slice(0, i + 1).join(' + ')} = ${cum}$.`, G.fig);
  }
  let k = 0, C = 0; while (C + G.f[k] < G.n / 2) { C += G.f[k]; k++; }
  return mc(`Cho mẫu số liệu ghép nhóm như bảng. Nhóm chứa trung vị là`, `$${G.label[k]}$`, G.label.filter((_, j) => j !== k).slice(0, 3).map((x) => `$${x}$`).concat(k === G.im ? [] : [`$${G.label[G.im]}$`]).slice(0, 4),
    `Cỡ mẫu $n = ${G.n}$, $\\frac{n}{2} = ${sq2(G.n / 2)}$. Tần số tích luỹ: ${G.f.map((_, j) => G.f.slice(0, j + 1).reduce((s, x) => s + x, 0)).join('; ')}. Nhóm đầu tiên có tần số tích luỹ $\\ge ${sq2(G.n / 2)}$ là $${G.label[k]}$.`, G.fig, txt);
}

// Bài 9. Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm
function ttghep(lv) {
  const G = groups(lv === 3), mids = G.L.map((l) => l + G.h / 2);
  if (lv === 1) {
    const S = sum(mids.map((m, i) => m * G.f[i])), mean = S / G.n;
    return mc('Cho mẫu số liệu ghép nhóm như bảng. Số trung bình của mẫu số liệu (làm tròn đến hàng phần trăm) là', r2(mean), [r2(sum(G.L.map((l, i) => l * G.f[i])) / G.n), r2(sum(mids) / 5), r2(mean + G.h / 2), r2(S / 5)],
      `Giá trị đại diện các nhóm: $${mids.map(sq2).join('; ')}$. $\\overline{x} = \\frac{${mids.map((m, i) => `${G.f[i]} \\cdot ${sq2(m)}`).join(' + ')}}{${G.n}} = \\frac{${sq2(S)}}{${G.n}} \\approx ${r2(mean)}$.`, G.fig);
  }
  if (lv === 2) {
    let k = 0, C = 0; while (C + G.f[k] < G.n / 2) { C += G.f[k]; k++; }
    const Me = G.L[k] + ((G.n / 2 - C) / G.f[k]) * G.h;
    return mc('Cho mẫu số liệu ghép nhóm như bảng. Trung vị của mẫu số liệu (làm tròn đến hàng phần trăm) là', r2(Me), [r2(G.L[k] + G.h / 2), r2(G.L[k] + ((G.n / 2) / G.f[k]) * G.h), r2(Me + G.h), r2(G.L[k])],
      `$\\frac{n}{2} = ${sq2(G.n / 2)}$, nhóm chứa trung vị là $${G.label[k]}$ với $u_m = ${G.L[k]}$, $n_m = ${G.f[k]}$, $C = ${C}$, $h = ${G.h}$. $M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m} \\cdot h = ${G.L[k]} + \\frac{${sq2(G.n / 2)} - ${C}}{${G.f[k]}} \\cdot ${G.h} \\approx ${r2(Me)}$.`, G.fig);
  }
  const m = G.im, a = G.f[m] - G.f[m - 1], b = G.f[m] - G.f[m + 1], Mo = G.L[m] + (a / (a + b)) * G.h;
  return mc('Cho mẫu số liệu ghép nhóm như bảng. Mốt của mẫu số liệu (làm tròn đến hàng phần trăm) là', r2(Mo), [r2(G.L[m] + G.h / 2), r2(G.L[m] + (b / (a + b)) * G.h), r2(G.L[m]), r2(Mo + G.h)],
    `Nhóm có tần số lớn nhất là $${G.label[m]}$: $u_m = ${G.L[m]}$, $n_m = ${G.f[m]}$, $n_{m-1} = ${G.f[m - 1]}$, $n_{m+1} = ${G.f[m + 1]}$. $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot h = ${G.L[m]} + \\frac{${a}}{${a} + ${b}} \\cdot ${G.h} \\approx ${r2(Mo)}$.`, G.fig);
}

/* ===================== CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN ===================== */
const PYR = { P: { S: [2.2, 1.4, 4.2], A: [0, 0, 0], B: [4, 0, 0], C: [5, 2.8, 0], D: [1, 2.8, 0], O: [2.5, 1.4, 0] }, seg: ['SA', 'SB', 'SC', 'AB', 'BC'], hid: ['AD', 'DC', 'SD', 'AC', 'BD', 'SO'] };
const pyr = (extra = {}) => { const d = JSON.parse(JSON.stringify(PYR)); Object.entries(extra).forEach(([k, v]) => { if (k === 'P') Object.assign(d.P, v); else d[k] = (d[k] || []).concat(v); }); return { kind: 'space', data: d }; };
const PL = (s) => `$(${s})$`;
// Bài 10. Đường thẳng và mặt phẳng trong không gian
function dtmp(lv) {
  if (lv === 1) {
    const n = ri(3, 8), t = ri(0, 2), nm = { 3: 'tam giác', 4: 'tứ giác', 5: 'ngũ giác', 6: 'lục giác', 7: 'thất giác', 8: 'bát giác' }[n];
    if (t === 0) return mc(`Hình chóp có đáy là ${nm} có bao nhiêu cạnh?`, 2 * n, [n + 1, n, 3 * n], `Hình chóp đáy $n$-giác có $n$ cạnh đáy và $n$ cạnh bên: tổng $2n = ${2 * n}$ cạnh.`);
    if (t === 1) return mc(`Hình chóp có đáy là ${nm} có bao nhiêu mặt (kể cả mặt đáy)?`, n + 1, [n, 2 * n, n + 2], `Có $n = ${n}$ mặt bên và 1 mặt đáy: $${n + 1}$ mặt.`);
    return mc(`Hình chóp có đáy là ${nm} có bao nhiêu đỉnh?`, n + 1, [n, 2 * n, n + 2], `Gồm $${n}$ đỉnh của đáy và 1 đỉnh $S$: $${n + 1}$ đỉnh.`);
  }
  const PLN = [['SAB', 'SAB'], ['SBC', 'SBC'], ['SCD', 'SCD'], ['SAD', 'SAD'], ['SAC', 'SACO'], ['SBD', 'SBDO'], ['ABCD', 'ABCDO']];
  if (lv === 2) {
    let a, b, com; do { a = pick(PLN); b = pick(PLN); com = [...a[1]].filter((x) => b[1].includes(x)); } while (a === b || com.length !== 2);
    const ln = com.join(''), lines = ['SA', 'SB', 'SC', 'SD', 'SO', 'AC', 'BD', 'AB', 'BC', 'CD', 'AD'].filter((x) => x !== ln && x !== com.reverse().join(''));
    return mc(`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$. Giao tuyến của hai mặt phẳng ${PL(a[0])} và ${PL(b[0])} là đường thẳng`, `$${ln}$`, shuffle(lines).slice(0, 3).map((x) => `$${x}$`),
      `Hai điểm $${com[0]}$ và $${com[1]}$ cùng thuộc cả hai mặt phẳng ${PL(a[0])} và ${PL(b[0])}${ln.includes('O') ? ' ($O = AC \\cap BD$ nằm trên cả $AC$ và $BD$)' : ''}, nên giao tuyến là đường thẳng $${ln}$.`, pyr(), txt);
  }
  const V = pick([['C', 'SBD', 'SO', 'AM'], ['D', 'SAC', 'SO', 'BM']]);
  return mc(`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$, $M$ là trung điểm của $S${V[0]}$. Giao điểm của đường thẳng $${V[3]}$ với mặt phẳng ${PL(V[1])} là`,
    `giao điểm của $${V[3]}$ và $${V[2]}$`, [`giao điểm của $${V[3]}$ và $SB$`, `giao điểm của $${V[3]}$ và $BD$`, `giao điểm của $${V[3]}$ và $SD$`].map((x, i) => (i === 0 && V[0] === 'D' ? x.replace('SB', 'SA') : x)),
    `$${V[3]}$ nằm trong ${PL(V[0] === 'C' ? 'SAC' : 'SBD')}. Mặt phẳng này cắt ${PL(V[1])} theo giao tuyến $SO$. Trong mặt phẳng ${PL(V[0] === 'C' ? 'SAC' : 'SBD')}, $${V[3]}$ cắt $SO$ tại $I$; $I$ thuộc $SO \\subset (${V[1]})$ nên $I = ${V[3]} \\cap (${V[1]})$.`,
    pyr({ P: { M: V[0] === 'C' ? [3.6, 2.1, 2.1] : [1.6, 2.1, 2.1] }, hid: [V[3]] }), txt);
}

// Bài 11. Hai đường thẳng song song
function haidtss(lv) {
  if (lv === 1) {
    const [e, par, M, N, back] = pick([['SA, SB', 'CD', [1.1, 0.7, 2.1], [3.1, 0.7, 2.1], 0], ['SA, SD', 'BC', [1.1, 0.7, 2.1], [1.6, 2.1, 2.1], 1], ['SB, SC', 'AD', [3.1, 0.7, 2.1], [3.6, 2.1, 2.1], 0]]);
    const bse = e.replace(/S|, /g, '');
    return mc(`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Gọi $M$, $N$ lần lượt là trung điểm của $${e}$. Đường thẳng $MN$ song song với đường thẳng nào sau đây?`, `$${par}$`,
      ['SC', 'SO', 'AC', 'BD', 'SD', 'SA'].filter((x) => !e.includes(x)).slice(0, 3).map((x) => `$${x}$`),
      `$MN$ là đường trung bình của tam giác $S${bse}$ nên $MN \\parallel ${bse}$; mà $${bse} \\parallel ${par}$ (cạnh đối của hình bình hành) nên $MN \\parallel ${par}$.`,
      pyr(back ? { P: { M, N }, hid: ['MN'] } : { P: { M, N }, seg: ['MN'] }), txt);
  }
  if (lv === 2) {
    const [a, b, par] = pick([['SAB', 'SCD', 'AB'], ['SAD', 'SBC', 'AD']]);
    return mc(`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Giao tuyến của hai mặt phẳng ${PL(a)} và ${PL(b)} là`, `đường thẳng qua $S$ và song song với $${par}$`,
      [`đường thẳng $SO$`, `đường thẳng qua $S$ và song song với $AC$`, `đường thẳng qua $S$ và song song với $BD$`],
      `Hai mặt phẳng có điểm chung $S$ và lần lượt chứa hai đường thẳng song song (${par === 'AB' ? '$AB \\parallel CD$' : '$AD \\parallel BC$'}) nên giao tuyến đi qua $S$ và song song với $${par}$.`, pyr(), txt);
  }
  const k = ri(2, 9), AC = 2 * k, BD = 2 * ri(2, 9);
  return mc(`Cho tứ diện $ABCD$ có $AC = ${AC}$, $BD = ${BD}$. Gọi $M$, $N$, $P$, $Q$ lần lượt là trung điểm của $AB$, $BC$, $CD$, $DA$. Chu vi tứ giác $MNPQ$ bằng`, AC + BD, [(AC + BD) / 2, 2 * (AC + BD), AC * BD / 2, AC + BD + 2],
    `$MN$, $PQ$ là đường trung bình ứng với cạnh $AC$: $MN = PQ = ${AC / 2}$; $NP$, $QM$ ứng với $BD$: $NP = QM = ${BD / 2}$. $MNPQ$ là hình bình hành có chu vi $2(${AC / 2} + ${BD / 2}) = ${AC + BD}$.`,
    { kind: 'space', data: { P: { A: [1.8, 1, 3.4], B: [0, 0, 0], C: [3.4, 0, 0], D: [4.4, 2.6, 0], M: [0.9, 0.5, 1.7], N: [1.7, 0, 0], P: [3.9, 1.3, 0], Q: [3.1, 1.8, 1.7] }, seg: ['AB', 'AC', 'BC', 'AD', 'CD', 'MN', 'PQ'], hid: ['BD', 'NP', 'QM'] } });
}

// Bài 12. Đường thẳng và mặt phẳng song song
function dtssmp(lv) {
  const L = [['AB', 'SCD', 'AB \\parallel CD \\subset (SCD)'], ['CD', 'SAB', 'CD \\parallel AB \\subset (SAB)'], ['AD', 'SBC', 'AD \\parallel BC \\subset (SBC)'], ['BC', 'SAD', 'BC \\parallel AD \\subset (SAD)']];
  if (lv < 3) {
    const [ln, pl, why] = pick(L), others = ['SAB', 'SBC', 'SCD', 'SAD', 'SAC', 'SBD'].filter((x) => x !== pl && !(x.includes(ln[0]) && x.includes(ln[1])));
    return mc(`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Đường thẳng $${ln}$ song song với mặt phẳng nào sau đây?`, PL(pl), shuffle(others).slice(0, 3).map(PL),
      `$${ln}$ không nằm trong ${PL(pl)} và $${why}$ nên $${ln} \\parallel (${pl})$. Các mặt phẳng còn lại hoặc chứa $${ln}$, hoặc cắt $${ln}$.`, pyr(), txt);
  }
  const [mp, par, ok] = pick([['SA', 'SC', ['SBC', 'SCD']], ['SC', 'SA', ['SAB', 'SAD']]]), ans = pick(ok);
  return mc(`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$, $M$ là trung điểm của $${mp}$. Đường thẳng $OM$ song song với mặt phẳng nào sau đây?`, PL(ans),
    ['SAC', 'ABCD', ...['SAB', 'SAD', 'SBC', 'SCD'].filter((x) => !ok.includes(x))].slice(0, 3).map(PL),
    `$OM$ là đường trung bình của tam giác $SAC$ nên $OM \\parallel ${par}$. Mà $${par} \\subset (${ans})$ và $OM$ không nằm trong $(${ans})$ nên $OM \\parallel (${ans})$.`,
    pyr({ P: { M: mp === 'SA' ? [1.1, 0.7, 2.1] : [3.6, 2.1, 2.1] }, hid: ['OM'] }), txt);
}

// Bài 13. Hai mặt phẳng song song
function haimpss(lv) {
  if (lv === 1) {
    const n = ri(3, 8), t = ri(0, 2), nm = { 3: 'tam giác', 4: 'tứ giác', 5: 'ngũ giác', 6: 'lục giác', 7: 'thất giác', 8: 'bát giác' }[n];
    if (t === 0) return mc(`Hình lăng trụ có đáy là ${nm} có bao nhiêu cạnh?`, 3 * n, [2 * n, n + 2, 4 * n], `Lăng trụ đáy $n$-giác có $2n$ cạnh đáy và $n$ cạnh bên: $3n = ${3 * n}$ cạnh.`);
    if (t === 1) return mc(`Hình lăng trụ có đáy là ${nm} có bao nhiêu mặt?`, n + 2, [n + 1, 2 * n, 3 * n], `Có $${n}$ mặt bên và 2 mặt đáy: $${n + 2}$ mặt.`);
    return mc(`Hình lăng trụ có đáy là ${nm} có bao nhiêu đỉnh?`, 2 * n, [n + 1, 3 * n, n + 2], `Mỗi đáy có $${n}$ đỉnh: $2 \\cdot ${n} = ${2 * n}$ đỉnh.`);
  }
  if (lv === 2) {
    const [pts, ans] = pick([['SA, SB, SC', 'ABCD'], ['SA, SB, SD', 'ABCD'], ['SB, SC, SD', 'ABCD']]);
    return mc(`Cho hình chóp $S.ABCD$. Gọi $M$, $N$, $P$ lần lượt là trung điểm của $${pts}$. Mặt phẳng $(MNP)$ song song với mặt phẳng nào?`, PL(ans), ['SAB', 'SBC', 'SAC', 'SBD'].slice(0, 3).map(PL),
      `$MN$, $NP$ là các đường trung bình nên song song với hai cạnh của đáy; $(MNP)$ chứa hai đường thẳng cắt nhau cùng song song với $(ABCD)$ nên $(MNP) \\parallel (ABCD)$.`, pyr(), txt);
  }
  const [a, b] = pick([["AB'D'", "C'BD"], ["A'BD", "CB'D'"], ["ACB'", "A'C'D"]]);
  return mc(`Cho hình hộp $ABCD.A'B'C'D'$. Mặt phẳng $(${a})$ song song với mặt phẳng nào sau đây?`, PL(b), ["BCC'B'", "ACC'A'", "BDD'B'", "A'B'C'D'"].slice(0, 3).map(PL),
    `Trong hình hộp, các cặp đường thẳng tương ứng của hai mặt phẳng song song với nhau (chẳng hạn $B'D' \\parallel BD$, $AB' \\parallel DC'$ …) nên $(${a}) \\parallel (${b})$.`,
    { kind: 'space', data: { P: { A: [0, 0, 0], B: [3, 0, 0], C: [3.6, 2.4, 0], D: [0.6, 2.4, 0], "A'": [0, 0, 2.6], "B'": [3, 0, 2.6], "C'": [3.6, 2.4, 2.6], "D'": [0.6, 2.4, 2.6] },
      seg: ["AB", "BC", "CC'", "C'D'", "D'A'", "A'A", "A'B'", "B'C'", "BB'"], hid: ["AD", "DC", "DD'"] } }, txt);
}

// Bài 14. Phép chiếu song song
function chieuss(lv) {
  if (lv === 1) {
    const T = [['Hình chiếu song song của một hình vuông có thể là hình nào sau đây?', 'Hình bình hành', ['Hình thang có hai đáy khác nhau', 'Ngũ giác', 'Tam giác']],
      ['Hình chiếu song song của một tam giác (mặt phẳng tam giác không song song với phương chiếu) là', 'Một tam giác', ['Một hình bình hành', 'Một đường tròn', 'Một tứ giác']],
      ['Hình chiếu song song của hai đường thẳng song song (không song song với phương chiếu) là', 'Hai đường thẳng song song hoặc trùng nhau', ['Hai đường thẳng cắt nhau', 'Hai đường thẳng chéo nhau', 'Luôn là một điểm']]];
    const [q, a, w] = pick(T);
    return mc(q, a, w, 'Phép chiếu song song biến đường thẳng thành đường thẳng, giữ nguyên quan hệ song song (hoặc làm trùng nhau) và giữ tỉ số độ dài của hai đoạn thẳng cùng phương. Vì vậy hình bình hành có hình chiếu là hình bình hành, tam giác có hình chiếu là tam giác.', null, txt);
  }
  if (lv === 2) return mc('Phép chiếu song song không giữ nguyên tính chất nào sau đây?', pick(['Độ lớn của góc', 'Độ dài đoạn thẳng']),
    ['Tính thẳng hàng của ba điểm', 'Tỉ số độ dài hai đoạn thẳng cùng nằm trên một đường thẳng', 'Quan hệ song song của hai đường thẳng (không song song với phương chiếu)'],
    'Phép chiếu song song giữ tính thẳng hàng, giữ quan hệ song song và tỉ số hai đoạn thẳng cùng phương; nhưng không giữ độ dài và độ lớn góc (vì vậy tam giác đều có thể được vẽ thành tam giác thường).', null, txt);
  let a, b; do { a = ri(1, 5); b = ri(1, 5); } while (a === b || gcd(a, b) !== 1);
  const AB = (a + b) * ri(1, 3);
  return mc(`Điểm $M$ thuộc đoạn $AB$ với $\\frac{AM}{MB} = ${fr(a, b)}$. Qua phép chiếu song song, $A$, $B$, $M$ lần lượt có hình chiếu là $A'$, $B'$, $M'$ và $A'B' = ${AB}$. Độ dài $A'M'$ bằng`, fr(AB * a, a + b),
    [fr(AB * b, a + b), fr(AB * a, b), fr(AB, 2), fr(AB * a, a + b + 1)],
    `Phép chiếu song song giữ tỉ số hai đoạn thẳng cùng nằm trên một đường thẳng: $\\frac{A'M'}{A'B'} = \\frac{AM}{AB} = ${fr(a, a + b)}$ nên $A'M' = ${fr(a, a + b)} \\cdot ${AB} = ${fr(AB * a, a + b)}$.`);
}

/* ===================== CHƯƠNG V. GIỚI HẠN. HÀM SỐ LIÊN TỤC ===================== */
// Bài 15. Giới hạn của dãy số
function ghday(lv) {
  if (lv === 1) {
    const a = nz(-6, 6), b = ri(-6, 6), c = nz(-5, 5), d = ri(-6, 6);
    return mc(`Tính $\\lim \\frac{${poly([a, b], 'n')}}{${poly([c, d], 'n')}}$.`, fr(a, c), [fr(b, d || 1), fr(c, a), '0', fr(a + b, c + d || 1), '+\\infty'],
      `Chia cả tử và mẫu cho $n$: $\\lim \\frac{${a} + \\frac{${b}}{n}}{${c} + \\frac{${d}}{n}} = ${fr(a, c)}$.`);
  }
  if (lv === 2) {
    const a = nz(-5, 5), b = ri(-5, 5), dd = nz(-4, 4), e = ri(-5, 5), t = ri(0, 2);
    if (t === 0) return mc(`Tính $\\lim \\frac{${poly([a, b, 1], 'n')}}{${poly([dd, 0, e], 'n')}}$.`, fr(a, dd), ['0', fr(b, e || 1), '+\\infty', fr(1, e || 2)],
      `Chia tử và mẫu cho $n^2$: giới hạn bằng tỉ số hai hệ số của $n^2$: $${fr(a, dd)}$.`);
    if (t === 1) return mc(`Tính $\\lim \\frac{${poly([a, b], 'n')}}{${poly([dd, 0, e], 'n')}}$.`, '0', [fr(a, dd), '+\\infty', '-\\infty', fr(b, e || 3)], 'Bậc của tử (1) nhỏ hơn bậc của mẫu (2); chia tử và mẫu cho $n^2$ được giới hạn bằng $0$.');
    const s = Math.sign(a * dd) > 0 ? '+\\infty' : '-\\infty';
    return mc(`Tính $\\lim \\frac{${poly([a, b, 1], 'n')}}{${poly([dd, e], 'n')}}$.`, s, [s === '+\\infty' ? '-\\infty' : '+\\infty', fr(a, dd), '0'],
      `Chia tử và mẫu cho $n$: tử $\\approx ${a}n \\to ${a > 0 ? '+\\infty' : '-\\infty'}$, mẫu $\\to ${dd}$. Vậy giới hạn bằng $${s}$.`);
  }
  if (Math.random() < 0.5) {
    const u1 = nz(-9, 9), [qn, qd] = pick([[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [1, 4], [-1, 4], [3, 4]]), S = fr(u1 * qd, qd - qn);
    return mc(`Tính tổng của cấp số nhân lùi vô hạn có $u_1 = ${u1}$ và công bội $q = ${fr(qn, qd)}$.`, S, [fr(u1 * qd, qd + qn), fr(u1 * qn, qd - qn), fr(u1 * (qd - qn), qd), String(u1 * 2)],
      `$S = \\frac{u_1}{1 - q} = \\frac{${u1}}{1 - ${qn < 0 ? `(${fr(qn, qd)})` : fr(qn, qd)}} = ${S}$.`);
  }
  const two = Math.random() < 0.5, dgt = two ? ri(10, 98) : ri(1, 8), den = two ? 99 : 9;
  return mc(`Số thập phân vô hạn tuần hoàn $0,(${dgt})$ được viết dưới dạng phân số là`, fr(dgt, den), [fr(dgt, two ? 100 : 10), fr(dgt, two ? 90 : 99), fr(dgt + 1, den)],
    `$0,(${dgt}) = ${fr(dgt, 10 ** (two ? 2 : 1))} + ${fr(dgt, 10 ** (two ? 4 : 2))} + \\ldots$ là tổng cấp số nhân lùi vô hạn với $u_1 = ${fr(dgt, 10 ** (two ? 2 : 1))}$, $q = ${fr(1, 10 ** (two ? 2 : 1))}$: $S = \\frac{u_1}{1 - q} = ${fr(dgt, den)}$.`);
}

// Bài 16. Giới hạn của hàm số
function ghham(lv) {
  if (lv === 1) {
    const a = ri(-3, 3), c = [nz(-3, 3), ri(-5, 5), ri(-6, 6)], v = c[0] * a * a + c[1] * a + c[2];
    return mc(`Tính $\\lim_{x \\to ${a}} (${poly(c)})$.`, v, [c[0] * a * a - c[1] * a + c[2], -v, c[2], v + 1], `Hàm đa thức liên tục nên giới hạn bằng giá trị tại $x = ${a}$: $${c[0]} \\cdot ${p(a)}^2 + ${p(c[1])} \\cdot ${p(a)} + ${p(c[2])} = ${v}$.`);
  }
  if (lv === 2) {
    let r, s; do { r = ri(-5, 5); s = ri(-5, 5); } while (r === s);
    return mc(`Tính $\\lim_{x \\to ${r}} \\frac{${poly([1, -(r + s), r * s])}}{${poly([1, -r])}}$.`, r - s, [r + s, s - r, 0, 2 * r],
      `Dạng $\\frac{0}{0}$. Phân tích $${poly([1, -(r + s), r * s])} = (${poly([1, -r])})(${poly([1, -s])})$. Rút gọn: $\\lim_{x \\to ${r}} (${poly([1, -s])}) = ${r - s}$.`);
  }
  const a = ri(-4, 4), b = ri(-5, 5), side = pick(['+', '-']); if (a + b === 0) throw new Error('lại');
  const pos = (a + b > 0) === (side === '+'), ans = pos ? '+\\infty' : '-\\infty';
  return mc(`Tính $\\lim_{x \\to ${a}^{${side}}} \\frac{${poly([1, b])}}{${poly([1, -a])}}$.`, ans, [pos ? '-\\infty' : '+\\infty', '0', String(a + b)],
    `Khi $x \\to ${a}^{${side}}$: tử số $\\to ${a + b} ${a + b > 0 ? '> 0' : '< 0'}$, mẫu số $${poly([1, -a])} \\to 0$ và ${side === '+' ? 'dương' : 'âm'}. Vậy giới hạn bằng $${ans}$.`);
}

// Bài 17. Hàm số liên tục
function lientuc(lv) {
  if (lv === 1) {
    const ok = pick(['y = x^3 - 2x + 5', 'y = \\sin x', 'y = \\frac{1}{x^2 + 1}', 'y = \\cos 2x + x^2']), no = ['y = \\frac{1}{x}', 'y = \\tan x', 'y = \\sqrt{x}', 'y = \\frac{x + 1}{x - 2}', 'y = \\cot x'];
    return mc('Hàm số nào sau đây liên tục trên $\\R$?', `$${ok}$`, shuffle(no).slice(0, 3).map((x) => `$${x}$`),
      'Hàm đa thức, hàm $\\sin$, $\\cos$ và phân thức có mẫu luôn khác 0 liên tục trên $\\R$. Các hàm như $\\frac{1}{x}$, $\\tan x$, $\\sqrt{x}$ không xác định tại một số điểm của $\\R$.', null, txt);
  }
  if (lv === 2) {
    const a = nz(-5, 5);
    return mc(`Tìm $m$ để hàm số $f(x) = \\sys{\\frac{x^2 - ${a * a}}{${poly([1, -a])}} \\text{ khi } x \\ne ${a}}{m \\text{ khi } x = ${a}}$ liên tục tại $x = ${a}$.`, 2 * a, [a, 0, -2 * a, a * a],
      `$\\lim_{x \\to ${a}} f(x) = \\lim_{x \\to ${a}} (${poly([1, a])}) = ${2 * a}$. Hàm số liên tục tại $x = ${a}$ khi $m = f(${a}) = ${2 * a}$.`, null, (v) => `$m = ${v}$`);
  }
  const a = ri(-3, 3), pp = nz(-4, 4), q = ri(-5, 5), m = pp * a + q - a * a;
  return mc(`Tìm $m$ để hàm số $f(x) = \\sys{${poly([1, 0, 0])} + m \\text{ khi } x \\ge ${a}}{${poly([pp, q])} \\text{ khi } x < ${a}}$ liên tục trên $\\R$.`, m, [pp * a + q + a * a, -m, pp * a + q, m + 1],
    `Hai nhánh là đa thức nên chỉ cần xét tại $x = ${a}$: $\\lim_{x \\to ${a}^-} f(x) = ${pp * a + q}$, $f(${a}) = ${a * a} + m$. Liên tục khi $${a * a} + m = ${pp * a + q} \\Leftrightarrow m = ${m}$.`, null, (v) => `$m = ${v}$`);
}

/* ===================== CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT ===================== */
// Bài 18. Luỹ thừa với số mũ thực
function luythua(lv) {
  if (lv === 1) {
    const b = pick([2, 3, 5]), m = ri(-3, 5), n = ri(-3, 4), k = m + n; if (Math.abs(b ** k) > 2000) throw new Error('lại');
    return mc(`Giá trị của biểu thức $${b}^{${m}} \\cdot ${b}^{${n}}$ bằng`, fr(k >= 0 ? b ** k : 1, k >= 0 ? 1 : b ** -k), [fr(m * n >= 0 ? b ** (m * n) : 1, m * n >= 0 ? 1 : b ** (-m * n)), fr(k >= 0 ? (2 * b) ** k : 1, k >= 0 ? 1 : (2 * b) ** -k), String(b * k), fr(k >= 0 ? b ** (k + 1) : 1, k >= 0 ? 1 : b ** (-k - 1))],
      `$a^m \\cdot a^n = a^{m + n}$ nên $${b}^{${m}} \\cdot ${b}^{${n}} = ${b}^{${k}} = ${fr(k >= 0 ? b ** k : 1, k >= 0 ? 1 : b ** -k)}$.`);
  }
  if (lv === 2) {
    const [r, dd] = pick([[2, 2], [3, 2], [5, 2], [2, 3], [3, 3], [4, 3], [5, 3], [2, 4], [3, 4], [2, 5]]), base = r ** dd;
    const num = pick([1, 2, 3, -1, -2, -3].filter((x) => gcd(Math.abs(x), dd) === 1)), v = r ** Math.abs(num), ans = num > 0 ? String(v) : fr(1, v);
    return mc(`Giá trị của $${base}^{${fr(num, dd)}}$ bằng`, ans, [num > 0 ? fr(1, v) : String(v), String(r * Math.abs(num)), fr(base * Math.abs(num), dd), num > 0 ? String(r ** (num + 1)) : fr(1, r ** (1 - num))],
      `$${base} = ${r}^{${dd}}$ nên $${base}^{${fr(num, dd)}} = ${r}^{${dd} \\cdot ${num < 0 ? `(${fr(num, dd)})` : fr(num, dd)}} = ${r}^{${num}} = ${ans}$.`);
  }
  const pa = [[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [5, 6]], [a1, b1] = pick(pa), [a2, b2] = pick(pa), sg = pick([1, -1]);
  const N = a1 * b2 + sg * a2 * b1, Dd = b1 * b2, E = (n, d) => { const s = fr(n, d); return s === '1' ? 'a' : `a^{${s}}`; };
  return mc(`Với $a > 0$, rút gọn biểu thức $P = a^{${fr(a1, b1)}} ${sg > 0 ? '\\cdot' : ':'} a^{${fr(a2, b2)}}$.`, E(N, Dd), [E(a1 * b2 - sg * a2 * b1, Dd), E(a1 * a2, b1 * b2), E(a1 + sg * a2, b1 + b2), E(N + Dd, Dd)],
    `$a^m ${sg > 0 ? '\\cdot a^n = a^{m + n}' : ': a^n = a^{m - n}'}$: $${fr(a1, b1)} ${sg > 0 ? '+' : '-'} ${fr(a2, b2)} = ${fr(N, Dd)}$ nên $P = ${E(N, Dd)}$.`);
}

// Bài 19. Lôgarit
function logarit(lv) {
  if (lv === 1) {
    const b = pick([2, 3, 4, 5, 10]), k = ri(-3, 4), inv = k < 0, x = inv ? fr(1, b ** -k) : String(b ** k); if (b ** Math.abs(k) > 1000) throw new Error('lại');
    const half = b === 4 && Math.random() < 0.3;
    if (half) return mc('Giá trị của $\\log_4 2$ bằng', fr(1, 2), ['2', fr(-1, 2), '4'], '$2 = 4^{\\frac{1}{2}}$ nên $\\log_4 2 = \\frac{1}{2}$.');
    return mc(`Giá trị của $\\log_{${b}} ${x}$ bằng`, k, [-k, b * k || b, k + 1, k - 1], `$${x} = ${b}^{${k}}$ nên $\\log_{${b}} ${x} = ${k}$.`);
  }
  if (lv === 2) {
    const b = pick([2, 3, 5, 6, 10]), k = ri(1, 3), T = b ** k, divs = range(2, T - 1).filter((d) => T % d === 0 && d !== T / d && d % b && (T / d) % b);
    if (Math.random() < 0.5 && divs.length) { const u = pick(divs), v = T / u;
      return mc(`Giá trị của $\\log_{${b}} ${u} + \\log_{${b}} ${v}$ bằng`, k, [k + 1, u + v, k - 1, 2 * k], `$\\log_{${b}} ${u} + \\log_{${b}} ${v} = \\log_{${b}} (${u} \\cdot ${v}) = \\log_{${b}} ${T} = ${k}$.`); }
    const v = ri(2, 9), u = v * T;
    return mc(`Giá trị của $\\log_{${b}} ${u} - \\log_{${b}} ${v}$ bằng`, k, [k + 1, u - v, fr(u, v) === String(k) ? k + 2 : u / v, -k], `$\\log_{${b}} ${u} - \\log_{${b}} ${v} = \\log_{${b}} \\frac{${u}}{${v}} = \\log_{${b}} ${T} = ${k}$.`);
  }
  const i = ri(0, 3), j = ri(1, 3), N = 2 ** i * 3 ** j, E = (x, y) => terms([[x, ''], [y, 'a']]);
  return mc(`Đặt $a = \\log_2 3$. Biểu diễn $\\log_2 ${N}$ theo $a$.`, E(i, j), [E(j, i), E(i * j || 1, 1), E(i + j, 0) === '0' ? E(1, 1) : E(i + j, 0), E(i, j + 1)],
    `$${N} = 2^{${i}} \\cdot 3^{${j}}$ nên $\\log_2 ${N} = ${i} + ${j}\\log_2 3 = ${E(i, j)}$.`);
}

// Bài 20. Hàm số mũ và hàm số lôgarit
function hsmulog(lv) {
  if (lv === 1) {
    const c = ri(-5, 5), b = pick([2, 3, 5, '\\frac{1}{2}']), up = Math.random() < 0.5;
    const e = up ? poly([1, -c]) : poly([-1, c]), ans = up ? iv(c, INF) : iv(NINF, c);
    return mc(`Tập xác định của hàm số $y = \\log_{${b}} (${e})$ là`, `D = ${ans}`, [up ? iv(c, INF, '[') : iv(NINF, c, '(', ']'), up ? iv(NINF, c) : iv(c, INF), `\\R \\setminus \\{${c}\\}`, iv(-c, INF)].map((x) => `D = ${x}`),
      `Hàm số xác định khi $${e} > 0 \\Leftrightarrow x ${up ? '>' : '<'} ${c}$.`);
  }
  if (lv === 2) {
    const inc = Math.random() < 0.5, B = ['2^x', '\\left(\\frac{3}{2}\\right)^x', '(\\sqrt{3})^x', 'e^x', '\\log_3 x', '\\log_{\\sqrt{2}} x'], S = ['\\left(\\frac{1}{3}\\right)^x', '(0,5)^x', '\\left(\\frac{\\pi}{4}\\right)^x', '\\left(\\frac{2}{e}\\right)^x', '\\log_{\\frac{1}{2}} x', '\\log_{0,3} x'];
    return mc(`Hàm số nào sau đây ${inc ? 'đồng biến' : 'nghịch biến'} trên tập xác định của nó?`, `$y = ${pick(inc ? B : S)}$`, shuffle((inc ? S : B).slice()).slice(0, 3).map((x) => `$y = ${x}$`),
      'Hàm số $y = a^x$ và $y = \\log_a x$ đồng biến khi $a > 1$, nghịch biến khi $0 < a < 1$. Chú ý $\\frac{\\pi}{4} \\approx 0,785 < 1$, $\\frac{2}{e} \\approx 0,74 < 1$, $\\sqrt{3} > 1$.', null, txt);
  }
  const L = [['y = 2^x', { exp: [1, 2] }], ['y = \\left(\\frac{1}{2}\\right)^x', { exp: [1, 0.5] }], ['y = \\log_2 x', { log: [2] }], ['y = \\log_{\\frac{1}{2}} x', { log: [0.5] }]];
  const k = ri(0, 3), [e, c] = L[k];
  return mc('Đường cong trong hình là đồ thị của hàm số nào?', `$${e}$`, L.filter((_, i) => i !== k).map((x) => `$${x[0]}$`),
    k < 2 ? `Đồ thị đi qua điểm $(0; 1)$ và nằm phía trên trục $Ox$ nên là hàm số mũ; đồ thị ${k === 0 ? 'đi lên (đồng biến) nên cơ số lớn hơn 1' : 'đi xuống (nghịch biến) nên cơ số nhỏ hơn 1'}.`
      : `Đồ thị đi qua điểm $(1; 0)$ và nằm bên phải trục $Oy$ nên là hàm số lôgarit; đồ thị ${k === 2 ? 'đi lên nên cơ số lớn hơn 1' : 'đi xuống nên cơ số nhỏ hơn 1'}.`,
    { kind: 'coord', data: { x: [-3, 5], y: [-3, 5], curves: [c], pts: [k < 2 ? { x: 0, y: 1 } : { x: 1, y: 0 }] } }, txt);
}

// Bài 21. Phương trình, bất phương trình mũ và lôgarit
function ptmulog(lv) {
  if (lv === 1) {
    const b = pick([2, 3, 5]), k = ri(1, 4), c = ri(-4, 4);
    if (Math.random() < 0.5) return mc(`Nghiệm của phương trình $${b}^{${poly([1, -c])}} = ${b ** k}$ là`, `x = ${k + c}`, [`x = ${k - c}`, `x = ${b ** k + c}`, `x = ${k}`, `x = ${k * c || k + 2}`],
      `$${b}^{${poly([1, -c])}} = ${b}^{${k}} \\Leftrightarrow ${poly([1, -c])} = ${k} \\Leftrightarrow x = ${k + c}$.`);
    return mc(`Nghiệm của phương trình $\\log_{${b}} (${poly([1, -c])}) = ${k}$ là`, `x = ${b ** k + c}`, [`x = ${b ** k - c}`, `x = ${k + c}`, `x = ${b * k + c}`, `x = ${k ** b + c}`],
      `Điều kiện $x > ${c}$. Phương trình $\\Leftrightarrow ${poly([1, -c])} = ${b}^{${k}} = ${b ** k} \\Leftrightarrow x = ${b ** k + c}$ (thoả mãn).`);
  }
  if (lv === 2) {
    const half = Math.random() < 0.5, k = ri(1, 4), rel = pick(['>', '<', '\\ge', '\\le']), flip = { '>': '<', '<': '>', '\\ge': '\\le', '\\le': '\\ge' };
    const base = half ? '\\left(\\frac{1}{2}\\right)' : '2', val = 2 ** k, kk = half ? -k : k, r2 = half ? flip[rel] : rel;
    const soft = { '>': '\\ge', '\\ge': '>', '<': '\\le', '\\le': '<' };
    const sol = (r, v) => (r === '>' ? iv(v, INF) : r === '<' ? iv(NINF, v) : r === '\\ge' ? iv(v, INF, '[') : iv(NINF, v, '(', ']'));
    return mc(`Tập nghiệm của bất phương trình $${base}^x ${rel} ${val}$ là`, sol(r2, kk), [sol(flip[r2], kk), sol(soft[r2], kk), sol(r2, -kk), sol(rel, val)],
      half ? `$${val} = \\left(\\frac{1}{2}\\right)^{${kk}}$; cơ số $\\frac{1}{2} < 1$ nên đổi chiều: $x ${r2} ${kk}$.` : `$${val} = 2^{${k}}$; cơ số $2 > 1$ nên $x ${rel} ${k}$.`);
  }
  if (Math.random() < 0.5) {
    let a, b; do { a = ri(0, 3); b = ri(0, 3); } while (a === b);
    const t1 = 2 ** a, t2 = 2 ** b;
    return mc(`Tổng các nghiệm của phương trình $4^x - ${t1 + t2} \\cdot 2^x + ${t1 * t2} = 0$ là`, a + b, [t1 + t2, t1 * t2, a * b === a + b ? a + b + 1 : a * b, Math.log2(t1 + t2) % 1 ? a + b + 2 : Math.log2(t1 + t2)],
      `Đặt $t = 2^x > 0$: $t^2 - ${t1 + t2}t + ${t1 * t2} = 0 \\Leftrightarrow t = ${t1}$ hoặc $t = ${t2}$, suy ra $x = ${a}$ hoặc $x = ${b}$. Tổng các nghiệm bằng $${a + b}$.`);
  }
  const b = pick([2, 3]), k = ri(1, 3), c = ri(-3, 3), up = b ** k + c;
  return mc(`Tập nghiệm của bất phương trình $\\log_{${b}} (${poly([1, -c])}) < ${k}$ là`, iv(c, up), [iv(NINF, up), iv(c, up, '[', ']'), iv(up, INF), iv(c, k + c)],
    `Điều kiện $x > ${c}$. Cơ số $${b} > 1$: $${poly([1, -c])} < ${b}^{${k}} = ${b ** k} \\Leftrightarrow x < ${up}$. Kết hợp điều kiện: $${c} < x < ${up}$.`);
}

/* ===================== CHƯƠNG VII. QUAN HỆ VUÔNG GÓC TRONG KHÔNG GIAN ===================== */
const CUBE = () => ({ kind: 'space', data: { P: { A: [0, 0, 0], B: [2.6, 0, 0], C: [2.6, 2.6, 0], D: [0, 2.6, 0], "A'": [0, 0, 2.6], "B'": [2.6, 0, 2.6], "C'": [2.6, 2.6, 2.6], "D'": [0, 2.6, 2.6] },
  seg: ["AB", "BC", "CC'", "C'D'", "D'A'", "A'A", "A'B'", "B'C'", "BB'"], hid: ["AD", "DC", "DD'"] } });
const SQP = (h = 3.4, extra = {}) => { const d = { P: { S: [0, 0, h], A: [0, 0, 0], B: [3, 0, 0], C: [3, 3, 0], D: [0, 3, 0] }, seg: ['SA', 'SB', 'SC', 'AB', 'BC'], hid: ['AD', 'DC', 'SD'], ang: [['SAB']] };
  Object.entries(extra).forEach(([k, v]) => { if (k === 'P') Object.assign(d.P, v); else d[k] = (d[k] || []).concat(v); }); return { kind: 'space', data: d }; };
const SQTXT = 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$';
// Bài 22. Hai đường thẳng vuông góc
function gochaidt(lv) {
  if (lv < 3) {
    const L1 = [["AB", "B'C'", 90, "$B'C' \\parallel BC$ và $AB \\perp BC$"], ["AB", "A'C'", 45, "$A'C' \\parallel AC$ và $\\widehat{BAC} = 45^\\circ$"], ["AC", "B'D'", 90, "$B'D' \\parallel BD$ và $AC \\perp BD$"], ["AA'", "BC", 90, "$AA' \\parallel BB'$ và $BB' \\perp BC$"], ["AD", "B'C'", 0, "$AD \\parallel B'C'$"]];
    const L2 = [["AB'", "BC'", 60, "$BC' \\parallel AD'$ và tam giác $AB'D'$ đều"], ["AC", "A'D", 60, "$A'D \\parallel B'C$ và tam giác $AB'C$ đều"], ["AB'", "CD'", 90, "$CD' \\parallel BA'$ và hai đường chéo $AB'$, $A'B$ của hình vuông $ABB'A'$ vuông góc"], ["A'C'", "BD", 90, "$A'C' \\parallel AC$ và $AC \\perp BD$"], ["AD'", "BD", 60, "$BD \\parallel B'D'$ và tam giác $AB'D'$ đều"]];
    const [x, y, ang, why] = pick(lv === 1 ? L1 : L2);
    return mc(`Cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai đường thẳng $${x}$ và $${y}$ bằng`, ang, [0, 30, 45, 60, 90].filter((v) => v !== ang).slice(0, 3), `Vì ${why} nên góc giữa $${x}$ và $${y}$ bằng $${deg(ang)}$.`, CUBE(), D);
  }
  const [k, ang, sa] = pick([[1, 45, 'a'], [3, 60, 'a\\sqrt{3}'], [0, 30, '\\frac{a\\sqrt{3}}{3}']]);
  return mc(`${SQTXT} và $SA = ${sa}$. Góc giữa hai đường thẳng $SB$ và $CD$ bằng`, ang, [30, 45, 60, 90].filter((v) => v !== ang), `$CD \\parallel AB$ nên góc giữa $SB$ và $CD$ bằng góc $\\widehat{SBA}$. $\\tan \\widehat{SBA} = \\frac{SA}{AB} = ${k === 1 ? '1' : k === 3 ? '\\sqrt{3}' : '\\frac{\\sqrt{3}}{3}'}$ nên góc bằng $${deg(ang)}$.`, SQP(), D);
}

// Bài 23. Đường thẳng vuông góc với mặt phẳng
function dtvgmp(lv) {
  if (lv < 3) {
    const T = [['BC', 'SAB', '$BC \\perp AB$ (hình vuông) và $BC \\perp SA$'], ['CD', 'SAD', '$CD \\perp AD$ và $CD \\perp SA$'], ['BD', 'SAC', '$BD \\perp AC$ (hai đường chéo hình vuông) và $BD \\perp SA$'], ['AB', 'SAD', '$AB \\perp AD$ và $AB \\perp SA$']];
    const [l, pl, why] = pick(T), wr = ['SBC', 'SCD', 'SBD', 'SAC', 'SAB', 'SAD'].filter((x) => x !== pl && !(x.includes(l[0]) && x.includes(l[1])));
    return mc(`${SQTXT}. Đường thẳng $${l}$ vuông góc với mặt phẳng nào sau đây?`, PL(pl), shuffle(wr).slice(0, 3).map(PL),
      `Vì ${why}; hai đường thẳng này cắt nhau và nằm trong $(${pl})$ nên $${l} \\perp (${pl})$.`, SQP(), txt);
  }
  return mc('Cho hình chóp $S.ABC$ có đáy là tam giác đều, $SA \\perp (ABC)$, $M$ là trung điểm của $BC$. Khẳng định nào sau đây đúng?', '$BC \\perp (SAM)$',
    ['$BC \\perp (SAB)$', '$BC \\perp (SAC)$', '$AM \\perp (SBC)$'],
    'Tam giác $ABC$ đều nên $AM \\perp BC$; $SA \\perp (ABC)$ nên $SA \\perp BC$. Vậy $BC$ vuông góc với hai đường thẳng cắt nhau $AM$, $SA$ của $(SAM)$, tức $BC \\perp (SAM)$.',
    { kind: 'space', data: { P: { S: [0, 0, 3.4], A: [0, 0, 0], B: [3.4, 0, 0], C: [1.7, 2.9, 0], M: [2.55, 1.45, 0] }, seg: ['SA', 'SB', 'SC', 'AB', 'BC', 'SM'], hid: ['AC', 'AM'], ang: [['SAB']] } }, txt);
}

// Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng
function gocdtmp(lv) {
  if (lv === 1) {
    const [l, ans, w] = pick([['SC', '\\widehat{SCA}', ['\\widehat{SCB}', '\\widehat{CSA}', '\\widehat{SCD}']], ['SB', '\\widehat{SBA}', ['\\widehat{SBC}', '\\widehat{BSA}', '\\widehat{SBD}']], ['SD', '\\widehat{SDA}', ['\\widehat{SDC}', '\\widehat{DSA}', '\\widehat{SDB}']]]);
    return mc(`${SQTXT}. Góc giữa đường thẳng $${l}$ và mặt phẳng $(ABCD)$ là góc nào?`, `$${ans}$`, w.map((x) => `$${x}$`),
      `$SA \\perp (ABCD)$ nên $A$ là hình chiếu của $S$; hình chiếu của $${l}$ trên $(ABCD)$ là $A${l[1]}$. Góc cần tìm là $${ans}$.`, SQP(), txt);
  }
  if (lv === 2) {
    const [sa, ang, t] = pick([['a', 45, '1'], ['a\\sqrt{3}', 60, '\\sqrt{3}'], ['\\frac{a\\sqrt{3}}{3}', 30, '\\frac{\\sqrt{3}}{3}']]);
    return mc(`${SQTXT} và $SA = ${sa}$. Góc giữa đường thẳng $SB$ và mặt phẳng $(ABCD)$ bằng`, ang, [30, 45, 60, 90].filter((v) => v !== ang), `Góc cần tìm là $\\widehat{SBA}$ với $\\tan \\widehat{SBA} = \\frac{SA}{AB} = ${t}$ nên bằng $${deg(ang)}$.`, SQP(), D);
  }
  const [sa, ang, t] = pick([['a\\sqrt{2}', 45, '1'], ['a\\sqrt{6}', 60, '\\sqrt{3}'], ['\\frac{a\\sqrt{6}}{3}', 30, '\\frac{\\sqrt{3}}{3}']]);
  return mc(`${SQTXT} và $SA = ${sa}$. Góc giữa đường thẳng $SC$ và mặt phẳng $(ABCD)$ bằng`, ang, [30, 45, 60, 90].filter((v) => v !== ang),
    `Góc cần tìm là $\\widehat{SCA}$. $AC = a\\sqrt{2}$ nên $\\tan \\widehat{SCA} = \\frac{SA}{AC} = \\frac{${sa}}{a\\sqrt{2}} = ${t}$, góc bằng $${deg(ang)}$.`, SQP(3.4, { seg: [] , hid: ['AC'] }), D);
}

// Bài 25. Hai mặt phẳng vuông góc
function haimpvg(lv) {
  if (lv === 1) {
    const ok = pick(['SAB', 'SAC', 'SAD']);
    return mc(`${SQTXT}. Mặt phẳng nào sau đây vuông góc với mặt phẳng $(ABCD)$?`, PL(ok), ['SBC', 'SCD', 'SBD'].map(PL),
      `$(${ok})$ chứa đường thẳng $SA \\perp (ABCD)$ nên $(${ok}) \\perp (ABCD)$. Các mặt phẳng còn lại không chứa đường thẳng nào vuông góc với $(ABCD)$.`, SQP(), txt);
  }
  if (lv === 2) {
    const [sa, ang, t] = pick([['a', 45, '1'], ['a\\sqrt{3}', 60, '\\sqrt{3}'], ['\\frac{a\\sqrt{3}}{3}', 30, '\\frac{\\sqrt{3}}{3}']]);
    return mc(`${SQTXT} và $SA = ${sa}$. Góc giữa hai mặt phẳng $(SBC)$ và $(ABCD)$ bằng`, ang, [30, 45, 60, 90].filter((v) => v !== ang),
      `$BC \\perp AB$ và $BC \\perp SA$ nên $BC \\perp SB$. Góc giữa $(SBC)$ và $(ABCD)$ là $\\widehat{SBA}$ với $\\tan \\widehat{SBA} = \\frac{SA}{AB} = ${t}$, bằng $${deg(ang)}$.`, SQP(), D);
  }
  const [sa, ang, t] = pick([['\\frac{a\\sqrt{2}}{2}', 45, '1'], ['\\frac{a\\sqrt{6}}{2}', 60, '\\sqrt{3}'], ['\\frac{a\\sqrt{6}}{6}', 30, '\\frac{\\sqrt{3}}{3}']]);
  return mc(`${SQTXT} và $SA = ${sa}$. Gọi $O$ là tâm hình vuông. Góc giữa hai mặt phẳng $(SBD)$ và $(ABCD)$ bằng`, ang, [30, 45, 60, 90].filter((v) => v !== ang),
    `$BD \\perp AC$, $BD \\perp SA$ nên $BD \\perp SO$. Góc giữa hai mặt phẳng là $\\widehat{SOA}$; $AO = \\frac{a\\sqrt{2}}{2}$ nên $\\tan \\widehat{SOA} = \\frac{SA}{AO} = ${t}$, góc bằng $${deg(ang)}$.`,
    SQP(3.4, { P: { O: [1.5, 1.5, 0] }, hid: ['AC', 'BD', 'SO'] }), D);
}

// Bài 26. Khoảng cách
function khoangcach(lv) {
  if (lv === 1) {
    const T = [["A", "(BCC'B')", 'a', "AB \\perp (BCC'B')", 0], ["A", "(CDD'C')", 'a', "AD \\perp (CDD'C')", 0], ["AA'", "CC'", 'a\\sqrt{2}', "AC \\perp AA'$, $AC \\perp CC'", 1], ["AB", "C'D'", 'a\\sqrt{2}', "BC' \\perp AB$, $BC' \\perp C'D'", 1], ["(ABCD)", "(A'B'C'D')", 'a', "AA' \\perp (ABCD)", 2]];
    const [x, y, ans, why, kind] = pick(T), q = [`từ điểm $${x}$ đến mặt phẳng $${y}$`, `giữa hai đường thẳng $${x}$ và $${y}$`, `giữa hai mặt phẳng $${x}$ và $${y}$`][kind];
    return mc(`Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $a$. Khoảng cách ${q} bằng`, ans, ['a', 'a\\sqrt{2}', 'a\\sqrt{3}', '\\frac{a\\sqrt{2}}{2}', '2a'].filter((v) => v !== ans).slice(0, 3),
      `Vì $${why}$ nên khoảng cách cần tìm bằng $${ans}$.`, CUBE());
  }
  if (lv === 2) {
    const s = pick([1, 2, 3]), sa1 = s === 1 ? 'a' : `a\\sqrt{${s}}`, ans = sa(1, s * (s + 1), s + 1);
    return mc(`${SQTXT} và $SA = ${sa1}$. Khoảng cách từ $A$ đến mặt phẳng $(SBC)$ bằng`, ans, [1, 2, 3].filter((x) => x !== s).map((x) => sa(1, x * (x + 1), x + 1)).concat([sa1 === 'a' ? 'a\\sqrt{2}' : 'a']),
      `Kẻ $AH \\perp SB$ ($H \\in SB$). Vì $BC \\perp (SAB)$ nên $BC \\perp AH$, do đó $AH \\perp (SBC)$. Trong tam giác $SAB$ vuông tại $A$: $\\frac{1}{AH^2} = \\frac{1}{SA^2} + \\frac{1}{AB^2} = \\frac{1}{${s === 1 ? '' : s}a^2} + \\frac{1}{a^2}$, suy ra $AH = ${ans}$.`.replace('\\frac{1}{a^2} + \\frac{1}{a^2}', '\\frac{2}{a^2}'),
      SQP(3.4, { P: { H: [1.5, 0, 1.7] }, hid: ['AH'] }));
  }
  const T = [['B', '(SAC)', '\\frac{a\\sqrt{2}}{2}', '$BD \\perp (SAC)$ tại $O$ nên khoảng cách bằng $BO = \\frac{a\\sqrt{2}}{2}$'], ['D', '(SAC)', '\\frac{a\\sqrt{2}}{2}', '$BD \\perp (SAC)$ tại $O$ nên khoảng cách bằng $DO = \\frac{a\\sqrt{2}}{2}$'],
    ['C', '(SAB)', 'a', '$CB \\perp (SAB)$ nên khoảng cách bằng $CB = a$'], ['C', '(SAD)', 'a', '$CD \\perp (SAD)$ nên khoảng cách bằng $CD = a$']];
  const [x, y, ans, why] = pick(T);
  return mc(`${SQTXT}. Khoảng cách từ điểm $${x}$ đến mặt phẳng $${y}$ bằng`, ans, ['a', '\\frac{a\\sqrt{2}}{2}', 'a\\sqrt{2}', '\\frac{a}{2}'].filter((v) => v !== ans).slice(0, 3), why + '.', SQP(3.4, { P: { O: [1.5, 1.5, 0] }, hid: ['AC', 'BD'] }));
}

// Bài 27. Thể tích
function thetich(lv) {
  if (lv === 1) {
    const a = ri(2, 9), h = 3 * ri(1, 4);
    return mc(`Hình chóp có đáy là hình vuông cạnh $${a}$ cm và chiều cao $${h}$ cm. Thể tích khối chóp là`, (a * a * h) / 3, [a * a * h, (a * h) / 3, (a * a * h) / 2, 4 * a * h],
      `$V = \\frac{1}{3}Bh = \\frac{1}{3} \\cdot ${a * a} \\cdot ${h} = ${(a * a * h) / 3}$ (cm³).`, null, (v) => `$${v}$ cm³`);
  }
  if (lv === 2) {
    if (Math.random() < 0.5) { const a = ri(2, 8), b = ri(2, 8), h = ri(2, 9);
      return mc(`Khối lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông $${a}$ cm và $${b}$ cm, chiều cao $${h}$ cm. Thể tích khối lăng trụ là`, fr(a * b * h, 2), [String(a * b * h), fr(a * b * h, 6), fr(a * b * h, 3), String((a + b) * h)],
        `Diện tích đáy $B = \\frac{1}{2} \\cdot ${a} \\cdot ${b} = ${fr(a * b, 2)}$. $V = Bh = ${fr(a * b, 2)} \\cdot ${h} = ${fr(a * b * h, 2)}$ (cm³).`, null, (v) => `$${v}$ cm³`); }
    const x = ri(2, 9), y = ri(2, 9), z = ri(2, 9);
    return mc(`Cho tứ diện $OABC$ có $OA$, $OB$, $OC$ đôi một vuông góc với $OA = ${x}$, $OB = ${y}$, $OC = ${z}$. Thể tích khối tứ diện là`, fr(x * y * z, 6), [fr(x * y * z, 3), fr(x * y * z, 2), String(x * y * z), fr(x * y * z, 12)],
      `$V = \\frac{1}{3} \\cdot S_{OAB} \\cdot OC = \\frac{1}{3} \\cdot \\frac{1}{2} \\cdot ${x} \\cdot ${y} \\cdot ${z} = ${fr(x * y * z, 6)}$.`, null, (v) => `$${v}$`);
  }
  if (Math.random() < 0.5) {
    const [sa1, v, ex] = pick([['a', '\\frac{a^3}{3}', 'a'], ['a\\sqrt{3}', '\\frac{a^3\\sqrt{3}}{3}', 'a\\sqrt{3}'], ['2a', '\\frac{2a^3}{3}', '2a'], ['a\\sqrt{2}', '\\frac{a^3\\sqrt{2}}{3}', 'a\\sqrt{2}']]);
    return mc(`${SQTXT} và $SA = ${sa1}$. Thể tích khối chóp $S.ABCD$ là`, v, ['\\frac{a^3}{3}', '\\frac{a^3\\sqrt{3}}{3}', '\\frac{2a^3}{3}', '\\frac{a^3\\sqrt{2}}{3}', 'a^3', '\\frac{a^3}{6}'].filter((x) => x !== v).slice(0, 3),
      `$V = \\frac{1}{3} \\cdot S_{ABCD} \\cdot SA = \\frac{1}{3} \\cdot a^2 \\cdot ${ex} = ${v}$.`, SQP());
  }
  return mc('Thể tích khối tứ diện đều cạnh $a$ là', '\\frac{a^3\\sqrt{2}}{12}', ['\\frac{a^3\\sqrt{3}}{12}', '\\frac{a^3\\sqrt{2}}{4}', '\\frac{a^3\\sqrt{3}}{4}', '\\frac{a^3}{6}'],
    'Đáy là tam giác đều có diện tích $\\frac{a^2\\sqrt{3}}{4}$. Chân đường cao là trọng tâm $G$ của đáy, $AG = \\frac{a\\sqrt{3}}{3}$, chiều cao $h = \\sqrt{a^2 - \\frac{a^2}{3}} = \\frac{a\\sqrt{6}}{3}$. $V = \\frac{1}{3} \\cdot \\frac{a^2\\sqrt{3}}{4} \\cdot \\frac{a\\sqrt{6}}{3} = \\frac{a^3\\sqrt{2}}{12}$.');
}

/* ===================== CHƯƠNG VIII. CÁC QUY TẮC TÍNH XÁC SUẤT ===================== */
const P1 = (v) => dc(v, 4);
// Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập
function bienco(lv) {
  if (lv === 1) {
    const EV = [['A: "Xuất hiện mặt có số chấm chẵn"', [2, 4, 6]], ['A: "Xuất hiện mặt có số chấm lẻ"', [1, 3, 5]], ['A: "Xuất hiện mặt có số chấm là số nguyên tố"', [2, 3, 5]]];
    const EV2 = [['B: "Số chấm lớn hơn 3"', [4, 5, 6]], ['B: "Số chấm nhỏ hơn 4"', [1, 2, 3]], ['B: "Số chấm chia hết cho 3"', [3, 6]]];
    const [a, A] = pick(EV), [b, B] = pick(EV2), cap = A.filter((x) => B.includes(x)), cup = [...new Set(A.concat(B))].sort();
    const S = (l) => `\\{${l.join('; ')}\\}`.replace('\\{\\}', '\\varnothing'), op = Math.random() < 0.5;
    const ans = op ? S(cap) : S(cup);
    return mc(`Gieo một con xúc xắc. Xét các biến cố ${a} và ${b}. Biến cố ${op ? '$A \\cap B$ (giao)' : '$A \\cup B$ (hợp)'} là`, ans, [op ? S(cup) : S(cap), S(A), S(B), S([1, 2, 3, 4, 5, 6].filter((x) => !cup.includes(x)))].filter((x) => x !== ans),
      `$A = ${S(A)}$, $B = ${S(B)}$. $A \\cap B$ gồm kết quả thuộc cả hai: $${S(cap)}$; $A \\cup B$ gồm kết quả thuộc ít nhất một: $${S(cup)}$.`);
  }
  if (lv === 2) {
    const a = ri(1, 9) / 10, b = ri(1, 9) / 10, ind = Math.random() < 0.5, ab = ind ? a * b : Math.round(a * b * 100 + pick([-4, -2, 2, 4])) / 100;
    if (ab <= 0 || ab >= Math.min(a, b)) throw new Error('lại');
    return mc(`Cho hai biến cố $A$, $B$ với $P(A) = ${P1(a)}$, $P(B) = ${P1(b)}$ và $P(AB) = ${P1(ab)}$. Khẳng định nào sau đây đúng?`, ind ? '$A$ và $B$ độc lập' : '$A$ và $B$ không độc lập',
      [ind ? '$A$ và $B$ không độc lập' : '$A$ và $B$ độc lập', '$A$ và $B$ xung khắc', '$B$ là biến cố đối của $A$'],
      `$P(A) \\cdot P(B) = ${P1(a)} \\cdot ${P1(b)} = ${P1(a * b)}$ ${ind ? '=' : '\\ne'} $P(AB)$ nên $A$ và $B$ ${ind ? '' : 'không '}độc lập. Vì $P(AB) \\ne 0$ nên không xung khắc.`, null, txt);
  }
  return mc('Gieo hai đồng xu cân đối. Gọi $A$: "Đồng xu thứ nhất xuất hiện mặt ngửa", $B$: "Đồng xu thứ hai xuất hiện mặt ngửa". Khẳng định nào sau đây đúng?', pick(['$A$ và $B$ độc lập', '$P(AB) = \\frac{1}{4}$']),
    ['$A$ và $B$ xung khắc', '$P(A \\cup B) = 1$', '$P(AB) = \\frac{1}{2}$'],
    'Kết quả của đồng xu này không ảnh hưởng đến đồng xu kia nên $A$, $B$ độc lập: $P(AB) = \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$. $A$, $B$ có thể cùng xảy ra nên không xung khắc; $P(A \\cup B) = \\frac{3}{4}$.', null, txt);
}

// Bài 29. Công thức cộng xác suất
function congxs(lv) {
  if (lv === 1) {
    const a = ri(1, 5) / 10, b = ri(1, 4) / 10;
    return mc(`Cho $A$, $B$ là hai biến cố xung khắc với $P(A) = ${P1(a)}$, $P(B) = ${P1(b)}$. Tính $P(A \\cup B)$.`, P1(a + b), [P1(a * b), P1(Math.abs(a - b)) === '0' ? P1(1 - a) : P1(Math.abs(a - b)), P1(a + b - a * b), P1(1 - a - b)],
      `$A$, $B$ xung khắc nên $P(A \\cup B) = P(A) + P(B) = ${P1(a)} + ${P1(b)} = ${P1(a + b)}$.`);
  }
  if (lv === 2) {
    const a = ri(3, 7) / 10, b = ri(2, 6) / 10, ab = ri(1, Math.min(a, b) * 10 - 1) / 10;
    if (a + b - ab > 1) throw new Error('lại');
    return mc(`Cho hai biến cố $A$, $B$ với $P(A) = ${P1(a)}$, $P(B) = ${P1(b)}$, $P(AB) = ${P1(ab)}$. Tính $P(A \\cup B)$.`, P1(a + b - ab), [P1(a + b), P1(a + b - 2 * ab), P1(a * b), P1(1 - ab)],
      `Công thức cộng: $P(A \\cup B) = P(A) + P(B) - P(AB) = ${P1(a)} + ${P1(b)} - ${P1(ab)} = ${P1(a + b - ab)}$.`);
  }
  let N, t, v, both; do { N = ri(30, 45); both = ri(3, 8); t = ri(both + 3, 20); v = ri(both + 3, 20); } while (t + v - both >= N);
  return mc(`Lớp 11A có ${N} học sinh, trong đó ${t} em giỏi Toán, ${v} em giỏi Văn và ${both} em giỏi cả hai môn. Chọn ngẫu nhiên một em. Xác suất để em đó giỏi ít nhất một trong hai môn là`, fr(t + v - both, N),
    [fr(t + v, N), fr(both, N), fr(N - t - v + both, N), fr(t + v - 2 * both, N)],
    `$P(T \\cup V) = P(T) + P(V) - P(TV) = \\frac{${t}}{${N}} + \\frac{${v}}{${N}} - \\frac{${both}}{${N}} = ${fr(t + v - both, N)}$.`);
}

// Bài 30. Công thức nhân xác suất cho hai biến cố độc lập
function nhanxs(lv) {
  const a = ri(5, 9) / 10, b = ri(4, 9) / 10;
  const intro = `Hai xạ thủ độc lập cùng bắn vào một bia, mỗi người bắn một viên. Xác suất bắn trúng của người thứ nhất là $${P1(a)}$, của người thứ hai là $${P1(b)}$.`;
  if (lv === 1) return mc(`${intro} Xác suất để cả hai người cùng bắn trúng là`, P1(a * b), [P1(a + b - a * b), P1((a + b) / 2), P1((1 - a) * (1 - b)), P1(a + b - 1) === P1(a * b) ? P1(a * b + 0.1) : P1(Math.max(0.01, a + b - 1))],
    `Hai biến cố độc lập nên $P(AB) = P(A) \\cdot P(B) = ${P1(a)} \\cdot ${P1(b)} = ${P1(a * b)}$.`);
  if (lv === 2) return mc(`${intro} Xác suất để có ít nhất một người bắn trúng là`, P1(1 - (1 - a) * (1 - b)), [P1(a * b), P1((1 - a) * (1 - b)), P1(a + b - 1 > 0 ? a + b - 1 : 0.5), P1(a * (1 - b) + b * (1 - a))],
    `Biến cố đối: cả hai đều trượt, xác suất $(1 - ${P1(a)})(1 - ${P1(b)}) = ${P1((1 - a) * (1 - b))}$. Vậy $P = 1 - ${P1((1 - a) * (1 - b))} = ${P1(1 - (1 - a) * (1 - b))}$.`);
  const e = a * (1 - b) + b * (1 - a);
  return mc(`${intro} Xác suất để có đúng một người bắn trúng là`, P1(e), [P1(a * b), P1(1 - (1 - a) * (1 - b)), P1(a * (1 - b)), P1(1 - e) === P1(e) ? P1(e + 0.1) : P1(1 - e)],
    `Đúng một người trúng: người thứ nhất trúng và người thứ hai trượt, hoặc ngược lại: $${P1(a)} \\cdot ${P1(1 - b)} + ${P1(1 - a)} \\cdot ${P1(b)} = ${P1(e)}$.`);
}

/* ===================== CHƯƠNG IX. ĐẠO HÀM ===================== */
// Bài 31. Định nghĩa và ý nghĩa của đạo hàm
function dhdn(lv) {
  if (lv === 1) {
    const a = nz(-3, 3), x0 = ri(-4, 4);
    return mc(`Cho hàm số $f(x) = ${cf(a, 1)}x^2$. Dùng định nghĩa, tính $f'(${x0})$.`, 2 * a * x0, [a * x0 * x0, a * x0, -2 * a * x0 || 2 * a, 2 * x0],
      `$f'(${x0}) = \\lim_{x \\to ${x0}} \\frac{f(x) - f(${x0})}{x - ${p(x0)}} = \\lim_{x \\to ${x0}} \\frac{${a}(x^2 - ${x0 * x0})}{x - ${p(x0)}} = \\lim_{x \\to ${x0}} ${a}(x + ${p(x0)}) = ${2 * a * x0}$.`);
  }
  if (lv === 2) {
    const a = ri(1, 5), b = ri(0, 10), t0 = ri(1, 6);
    return mc(`Một vật chuyển động có quãng đường $s(t) = ${terms([[a, 't^2'], [b, 't']])}$ (mét), $t$ tính bằng giây. Vận tốc tức thời của vật tại thời điểm $t = ${t0}$ giây là`, 2 * a * t0 + b,
      [a * t0 * t0 + b * t0, a * t0 + b, 2 * a * t0, (a * t0 * t0 + b * t0) / t0 === 2 * a * t0 + b ? 2 * a * t0 + b + 1 : (a * t0 * t0 + b * t0) / t0],
      `Vận tốc tức thời $v(t_0) = s'(t_0)$. $s'(t) = ${terms([[2 * a, 't'], [b, '']])}$ nên $v(${t0}) = ${2 * a * t0 + b}$ (m/s).`, null, (v) => `$${v}$ m/s`);
  }
  const b = ri(-4, 4), c = ri(-5, 5), x0 = ri(-3, 3), y0 = x0 * x0 + b * x0 + c, k = 2 * x0 + b, m = y0 - k * x0;
  return mc(`Phương trình tiếp tuyến của parabol $y = ${poly([1, b, c])}$ tại điểm có hoành độ $x_0 = ${x0}$ là`, `y = ${poly([k, m])}`, [`y = ${poly([k, -m])}`, `y = ${poly([y0, m])}`, `y = ${poly([k, y0])}`, `y = ${poly([-k, m + 2 * k * x0])}`],
    `$y' = ${poly([2, b])}$, hệ số góc $k = y'(${x0}) = ${k}$; $y_0 = ${y0}$. Tiếp tuyến: $y = ${k}(x - ${p(x0)}) + ${p(y0)} = ${poly([k, m])}$.`);
}

// Bài 32. Các quy tắc tính đạo hàm
function qtdh(lv) {
  if (lv === 1) {
    const c = [nz(-4, 4), ri(-5, 5), ri(-6, 6), ri(-9, 9)], d = [3 * c[0], 2 * c[1], c[2]];
    return mc(`Đạo hàm của hàm số $y = ${poly(c)}$ là`, `y' = ${poly(d)}`, [`y' = ${poly([3 * c[0], 2 * c[1], c[2], c[3]])}`, `y' = ${poly([c[0], c[1], c[2]])}`, `y' = ${poly([3 * c[0], c[1], c[2]])}`],
      `$(x^n)' = nx^{n - 1}$ và đạo hàm của hằng số bằng 0: $y' = ${poly(d)}$.`);
  }
  if (lv === 2) {
    const k = nz(-5, 5), kk = k === 1 ? '' : k === -1 ? '-' : k;
    const T = [[`${kk}\\sqrt{x}`, `\\frac{${k}}{2\\sqrt{x}}`, [`\\frac{${k}}{\\sqrt{x}}`, `${kk}\\frac{1}{2x}`, `${2 * k}\\sqrt{x}`]],
      [`${kk}\\sin x`, `${kk}\\cos x`, [`${k === -1 ? '' : -k === -1 ? '-' : -k}\\cos x`, `${kk}\\sin x`, `${kk}\\tan x`]],
      [`${kk}\\cos x`, `${-k === 1 ? '' : -k === -1 ? '-' : -k}\\sin x`, [`${kk}\\sin x`, `${kk}\\cos x`, `${-k === 1 ? '' : -k === -1 ? '-' : -k}\\cos x`]],
      [`${kk}e^x`, `${kk}e^x`, [`${kk}xe^{x - 1}`, `${kk}e^{x - 1}`, `${kk}\\ln x`]],
      [`${kk}\\ln x`, `\\frac{${k}}{x}`, [`${kk}\\frac{1}{\\ln x}`, `${kk}e^x`, `\\frac{${k}}{x^2}`]],
      [`${kk}\\tan x`, `\\frac{${k}}{\\cos^2 x}`, [`\\frac{${k}}{\\sin^2 x}`, `\\frac{${-k}}{\\cos^2 x}`, `${kk}\\cot x`]],
      ['2^x', '2^x \\ln 2', ['x \\cdot 2^{x - 1}', '\\frac{2^x}{\\ln 2}', '2^x']], ['\\log_3 x', '\\frac{1}{x \\ln 3}', ['\\frac{\\ln 3}{x}', '\\frac{1}{x}', '\\frac{3}{x}']]];
    const [f, ans, w] = pick(T);
    return mc(`Đạo hàm của hàm số $y = ${f}$ là`, `y' = ${ans}`, w.map((x) => `y' = ${x}`),
      'Bảng đạo hàm: $(\\sqrt{x})\' = \\frac{1}{2\\sqrt{x}}$; $(\\sin x)\' = \\cos x$; $(\\cos x)\' = -\\sin x$; $(\\tan x)\' = \\frac{1}{\\cos^2 x}$; $(e^x)\' = e^x$; $(a^x)\' = a^x \\ln a$; $(\\ln x)\' = \\frac{1}{x}$; $(\\log_a x)\' = \\frac{1}{x \\ln a}$.');
  }
  const t = ri(0, 3), a = nz(-4, 4), b = ri(-5, 5), ax = poly([a, b]);
  if (t === 0) { const c = nz(-3, 3), d = ri(-5, 5), Dt = a * d - b * c; if (!Dt) throw new Error('lại');
    return mc(`Đạo hàm của hàm số $y = \\frac{${ax}}{${poly([c, d])}}$ là`, `y' = \\frac{${Dt}}{(${poly([c, d])})^2}`, [`y' = \\frac{${-Dt}}{(${poly([c, d])})^2}`, `y' = \\frac{${a * d + b * c}}{(${poly([c, d])})^2}`, `y' = ${fr(a, c)}`],
      `$\\left(\\frac{ax + b}{cx + d}\\right)' = \\frac{ad - bc}{(cx + d)^2} = \\frac{${a} \\cdot ${p(d)} - ${p(b)} \\cdot ${p(c)}}{(${poly([c, d])})^2} = \\frac{${Dt}}{(${poly([c, d])})^2}$.`); }
  if (t === 1) return mc(`Đạo hàm của hàm số $y = \\sin(${ax})$ là`, `y' = ${cf(a, 1)}\\cos(${ax})`, [`y' = \\cos(${ax})`, `y' = ${cf(-a, 1)}\\cos(${ax})`, `y' = ${cf(a, 1)}\\sin(${ax})`, `y' = ${cf(-a, 1)}\\sin(${ax})`],
    `Đạo hàm hàm hợp: $[\\sin u]' = u' \\cos u$ với $u = ${ax}$, $u' = ${a}$.`);
  if (t === 2) { if (b === 0) throw new Error('lại');
    return mc(`Đạo hàm của hàm số $y = \\ln(${ax})$ là`, `y' = \\frac{${a}}{${ax}}`, [`y' = \\frac{1}{${ax}}`, `y' = \\frac{${a}}{x}`, `y' = ${a}\\ln(${ax})`], `$[\\ln u]' = \\frac{u'}{u} = \\frac{${a}}{${ax}}$.`); }
  const n = ri(2, 5), r = n * a;
  return mc(`Đạo hàm của hàm số $y = (${ax})^{${n}}$ là`, `y' = ${r}(${ax})^{${n - 1 === 1 ? '' : n - 1}}`.replace('^{}', ''), [`y' = ${n}(${ax})^{${n - 1}}`.replace('^{1}', ''), `y' = ${r}(${ax})^{${n}}`, `y' = ${a}(${ax})^{${n - 1}}`.replace('^{1}', '')],
    `$[u^n]' = n u^{n - 1} u'$ với $u = ${ax}$, $u' = ${a}$: $y' = ${n} \\cdot ${p(a)} (${ax})^{${n - 1}} = ${r}(${ax})^{${n - 1}}$.`.replace(/\^\{1\}/g, ''));
}

// Bài 33. Đạo hàm cấp hai
function dhcap2(lv) {
  if (lv === 1) {
    const c = [nz(-3, 3), ri(-5, 5), ri(-5, 5), ri(-9, 9)], d2 = [6 * c[0], 2 * c[1]];
    return mc(`Đạo hàm cấp hai của hàm số $y = ${poly(c)}$ là`, `y'' = ${poly(d2)}`, [`y'' = ${poly([3 * c[0], 2 * c[1], c[2]])}`, `y'' = ${poly([3 * c[0], c[1]])}`, `y'' = ${poly([6 * c[0], 2 * c[1], c[2]])}`],
      `$y' = ${poly([3 * c[0], 2 * c[1], c[2]])}$, $y'' = (y')' = ${poly(d2)}$.`);
  }
  if (lv === 2) {
    const a = nz(-2, 2), b = ri(-3, 3), c = ri(-4, 4), x0 = ri(-2, 2), v = 12 * a * x0 * x0 + 6 * b * x0 + 2 * c;
    return mc(`Cho hàm số $f(x) = ${poly([a, b, c, 0, 0])}$. Giá trị $f''(${x0})$ bằng`, v, [4 * a * x0 ** 3 + 3 * b * x0 * x0 + 2 * c * x0, v + 2 * c, -v, 12 * a * x0 + 6 * b + 2 * c],
      `$f'(x) = ${poly([4 * a, 3 * b, 2 * c, 0])}$, $f''(x) = ${poly([12 * a, 6 * b, 2 * c])}$. $f''(${x0}) = ${v}$.`);
  }
  if (Math.random() < 0.5) {
    const a = ri(1, 6), b = ri(1, 9), t0 = ri(1, 5), acc = 6 * t0 - 2 * a;
    return mc(`Một chất điểm chuyển động theo phương trình $s(t) = t^3 - ${a}t^2 + ${b}t$ ($s$ tính bằng mét, $t$ tính bằng giây). Gia tốc của chất điểm tại thời điểm $t = ${t0}$ giây là`, acc,
      [3 * t0 * t0 - 2 * a * t0 + b, 6 * t0 - a, 6 * t0, 3 * t0 - 2 * a], `$v(t) = s'(t) = 3t^2 - ${2 * a}t + ${b}$, $a(t) = s''(t) = 6t - ${2 * a}$. Tại $t = ${t0}$: $a = ${acc}$ (m/s²).`, null, (v) => `$${v}$ m/s²`);
  }
  const k = ri(2, 5), fn = pick(['sin', 'cos']);
  return mc(`Đạo hàm cấp hai của hàm số $y = \\${fn} ${k}x$ là`, `y'' = -${k * k}\\${fn} ${k}x`, [`y'' = ${k * k}\\${fn} ${k}x`, `y'' = -${k}\\${fn} ${k}x`, `y'' = -${k * k}\\${fn === 'sin' ? 'cos' : 'sin'} ${k}x`],
    `$y' = ${fn === 'sin' ? `${k}\\cos ${k}x` : `-${k}\\sin ${k}x`}$, $y'' = -${k * k}\\${fn} ${k}x$.`);
}

/* ---------------- danh mục Toán 11 theo mục lục SGK ---------------- */
export const CHAPTERS11 = { I: 'Hàm số lượng giác và phương trình lượng giác', II: 'Dãy số. Cấp số cộng và cấp số nhân', III: 'Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm',
  IV: 'Quan hệ song song trong không gian', V: 'Giới hạn. Hàm số liên tục', VI: 'Hàm số mũ và hàm số lôgarit', VII: 'Quan hệ vuông góc trong không gian', VIII: 'Các quy tắc tính xác suất', IX: 'Đạo hàm' };
export const SKILLS11 = [
  { code: '11-GOCLG', ch: 'I', bai: 'Bài 1', icon: '🔄', name: 'Giá trị lượng giác của góc lượng giác', gen: goclg },
  { code: '11-CTLG', ch: 'I', bai: 'Bài 2', icon: '🧾', name: 'Công thức lượng giác', gen: ctlg },
  { code: '11-HSLG', ch: 'I', bai: 'Bài 3', icon: '〰️', name: 'Hàm số lượng giác', gen: hslg },
  { code: '11-PTLG', ch: 'I', bai: 'Bài 4', icon: '🎯', name: 'Phương trình lượng giác cơ bản', gen: ptlg },
  { code: '11-DAYSO', ch: 'II', bai: 'Bài 5', icon: '🔢', name: 'Dãy số', gen: dayso },
  { code: '11-CSC', ch: 'II', bai: 'Bài 6', icon: '🪜', name: 'Cấp số cộng', gen: csc },
  { code: '11-CSN', ch: 'II', bai: 'Bài 7', icon: '📈', name: 'Cấp số nhân', gen: csn },
  { code: '11-GHEPNHOM', ch: 'III', bai: 'Bài 8', icon: '🗂️', name: 'Mẫu số liệu ghép nhóm', gen: ghepnhom },
  { code: '11-TTGHEP', ch: 'III', bai: 'Bài 9', icon: '📊', name: 'Số trung bình, trung vị, mốt của mẫu ghép nhóm', gen: ttghep },
  { code: '11-DTMP', ch: 'IV', bai: 'Bài 10', icon: '🔺', name: 'Đường thẳng và mặt phẳng trong không gian', gen: dtmp },
  { code: '11-HAIDTSS', ch: 'IV', bai: 'Bài 11', icon: '🛤️', name: 'Hai đường thẳng song song', gen: haidtss },
  { code: '11-DTSSMP', ch: 'IV', bai: 'Bài 12', icon: '📏', name: 'Đường thẳng và mặt phẳng song song', gen: dtssmp },
  { code: '11-HAIMPSS', ch: 'IV', bai: 'Bài 13', icon: '📚', name: 'Hai mặt phẳng song song, hình lăng trụ', gen: haimpss },
  { code: '11-CHIEUSS', ch: 'IV', bai: 'Bài 14', icon: '🔦', name: 'Phép chiếu song song', gen: chieuss },
  { code: '11-GHDAY', ch: 'V', bai: 'Bài 15', icon: '♾️', name: 'Giới hạn của dãy số', gen: ghday },
  { code: '11-GHHAM', ch: 'V', bai: 'Bài 16', icon: '🎚️', name: 'Giới hạn của hàm số', gen: ghham },
  { code: '11-LIENTUC', ch: 'V', bai: 'Bài 17', icon: '🧵', name: 'Hàm số liên tục', gen: lientuc },
  { code: '11-LUYTHUA', ch: 'VI', bai: 'Bài 18', icon: '⚡', name: 'Luỹ thừa với số mũ thực', gen: luythua },
  { code: '11-LOGARIT', ch: 'VI', bai: 'Bài 19', icon: '🧮', name: 'Lôgarit', gen: logarit },
  { code: '11-HSMULOG', ch: 'VI', bai: 'Bài 20', icon: '📉', name: 'Hàm số mũ và hàm số lôgarit', gen: hsmulog },
  { code: '11-PTMULOG', ch: 'VI', bai: 'Bài 21', icon: '🔐', name: 'Phương trình, bất phương trình mũ và lôgarit', gen: ptmulog },
  { code: '11-GOCHAIDT', ch: 'VII', bai: 'Bài 22', icon: '✚', name: 'Hai đường thẳng vuông góc', gen: gochaidt },
  { code: '11-DTVGMP', ch: 'VII', bai: 'Bài 23', icon: '📌', name: 'Đường thẳng vuông góc với mặt phẳng', gen: dtvgmp },
  { code: '11-GOCDTMP', ch: 'VII', bai: 'Bài 24', icon: '📐', name: 'Góc giữa đường thẳng và mặt phẳng', gen: gocdtmp },
  { code: '11-HAIMPVG', ch: 'VII', bai: 'Bài 25', icon: '📖', name: 'Hai mặt phẳng vuông góc, góc nhị diện', gen: haimpvg },
  { code: '11-KHOANGCACH', ch: 'VII', bai: 'Bài 26', icon: '↕️', name: 'Khoảng cách', gen: khoangcach },
  { code: '11-THETICH', ch: 'VII', bai: 'Bài 27', icon: '🧊', name: 'Thể tích', gen: thetich },
  { code: '11-BIENCO', ch: 'VIII', bai: 'Bài 28', icon: '🎲', name: 'Biến cố hợp, giao, độc lập', gen: bienco },
  { code: '11-CONGXS', ch: 'VIII', bai: 'Bài 29', icon: '➕', name: 'Công thức cộng xác suất', gen: congxs },
  { code: '11-NHANXS', ch: 'VIII', bai: 'Bài 30', icon: '✖️', name: 'Công thức nhân xác suất', gen: nhanxs },
  { code: '11-DHDN', ch: 'IX', bai: 'Bài 31', icon: '🚀', name: 'Định nghĩa và ý nghĩa của đạo hàm', gen: dhdn },
  { code: '11-QTDH', ch: 'IX', bai: 'Bài 32', icon: '🧰', name: 'Các quy tắc tính đạo hàm', gen: qtdh },
  { code: '11-DHCAP2', ch: 'IX', bai: 'Bài 33', icon: '🏎️', name: 'Đạo hàm cấp hai', gen: dhcap2 },
].map((s) => ({ ...s, grade: 11 }));
