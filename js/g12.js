// g12.js — các dạng bài Toán 12 (SGK Kết nối tri thức với cuộc sống), mỗi dạng 3 mức: 1 dễ → 3 khó.
import { ri, pick, nz, gcd, shuffle, fr, p, deg, terms, poly, mc, txt, cf, dc, range, sum, rad, frad, iv, INF, NINF, pt3, eqPlane, prim, nCk } from './core.js';

const D = (v) => `$${deg(v)}$`;
const rp = (n, d = 1) => { // nπ/d tối giản
  if (n === 0) return '0';
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d); n /= g; d /= g;
  const num = (Math.abs(n) === 1 ? '' : Math.abs(n)) + '\\pi';
  return (n < 0 ? '-' : '') + (d === 1 ? num : `\\frac{${num}}{${d}}`);
};
const r2 = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
const P1 = (v) => dc(v, 4);
const sq2 = (v, a) => (a === 0 ? `${v}^2` : `(${v} ${a > 0 ? '-' : '+'} ${Math.abs(a)})^2`);
const yeq = (s) => `y = ${s}`;

/** Hàm bậc ba y' = 3a(x − x1)(x − x2) với hệ số nguyên. */
function cubic() {
  for (;;) {
    const x1 = ri(-3, 2), x2 = ri(x1 + 1, 3), a = pick([1, -1, 1, -1, 2, -2]);
    if ((a * (x1 + x2)) % 2) continue;
    const c = [a, -(3 * a * (x1 + x2)) / 2, 3 * a * x1 * x2, ri(-4, 4)], f = (x) => ((c[0] * x + c[1]) * x + c[2]) * x + c[3];
    if (Math.abs(f(x1) - f(x2)) > 30) continue;
    return { a, x1, x2, c, f, y1: f(x1), y2: f(x2) };
  }
}
const bbtOf = (K) => ({ kind: 'bbt', data: { xs: ['−∞', String(K.x1), String(K.x2), '+∞'], at: ['', '0', '0', ''], sg: K.a > 0 ? ['+', '-', '+'] : ['-', '+', '-'],
  fv: K.a > 0 ? [['−∞', 'lo'], [String(K.y1), 'hi'], [String(K.y2), 'lo'], ['+∞', 'hi']] : [['+∞', 'hi'], [String(K.y1), 'lo'], [String(K.y2), 'hi'], ['−∞', 'lo']] } });

/* ===================== CHƯƠNG I. ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT VÀ VẼ ĐỒ THỊ HÀM SỐ ===================== */
// Bài 1 (phần 1). Tính đơn điệu của hàm số
function dondieu(lv) {
  if (lv < 3) {
    const K = cubic(), up = Math.random() < 0.5, A = iv(NINF, K.x1), B = iv(K.x1, K.x2), C = iv(K.x2, INF);
    const incs = K.a > 0 ? [A, C] : [B], decs = K.a > 0 ? [B] : [A, C], ans = pick(up ? incs : decs);
    const wr = (up ? decs : incs).concat([iv(Math.min(K.y1, K.y2), Math.max(K.y1, K.y2)), iv(NINF, K.x2), iv(K.x1, INF)]);
    const fx = (r) => (r === 0 ? 'x' : `(x ${r > 0 ? '-' : '+'} ${Math.abs(r)})`);
    if (lv === 1) return mc(`Cho hàm số $y = f(x)$ có bảng biến thiên như hình. Hàm số ${up ? 'đồng biến' : 'nghịch biến'} trên khoảng nào dưới đây?`, ans, wr,
      `Hàm số ${up ? 'đồng biến' : 'nghịch biến'} trên khoảng mà $f'(x) ${up ? '> 0' : '< 0'}$ (mũi tên đi ${up ? 'lên' : 'xuống'}): ${(up ? incs : decs).map((x) => `$${x}$`).join(' và ')}. Chú ý khoảng ghi theo biến $x$, không phải theo giá trị $y$.`, bbtOf(K));
    return mc(`Hàm số $y = ${poly(K.c)}$ ${up ? 'đồng biến' : 'nghịch biến'} trên khoảng nào dưới đây?`, ans, wr,
      `$y' = ${poly([3 * K.a, 2 * K.c[1], K.c[2]])} = ${3 * K.a}${fx(K.x1)}${fx(K.x2)}$, $y' = 0 \\Leftrightarrow x = ${K.x1}$ hoặc $x = ${K.x2}$. Xét dấu $y'$: hàm số ${up ? 'đồng biến' : 'nghịch biến'} trên ${(up ? incs : decs).map((x) => `$${x}$`).join(' và ')}.`);
  }
  if (Math.random() < 0.5) {
    const b = nz(-3, 3), c = ri(-5, 5), M = 3 * b * b, strict = false;
    return mc(`Tìm tất cả giá trị của $m$ để hàm số $y = x^3 ${b > 0 ? '+' : '-'} ${Math.abs(3 * b)}x^2 + mx ${c < 0 ? '-' : '+'} ${Math.abs(c)}$ đồng biến trên $\\R$.`, `m \\ge ${M}`, [`m > ${M}`, `m \\le ${M}`, `m \\ge ${9 * b * b}`, `m < ${M}`],
      `$y' = 3x^2 ${b > 0 ? '+' : '-'} ${Math.abs(6 * b)}x + m$. Hàm số đồng biến trên $\\R$ khi $y' \\ge 0$ với mọi $x$ $\\Leftrightarrow \\Delta' = ${9 * b * b} - 3m \\le 0 \\Leftrightarrow m \\ge ${M}$.${strict ? '' : ''}`);
  }
  const d = nz(-4, 4);
  return mc(`Tìm tất cả giá trị của $m$ để hàm số $y = \\frac{${poly([1, 0])} + m}{${poly([1, d])}}$ đồng biến trên từng khoảng xác định.`, `m < ${d}`, [`m > ${d}`, `m \\le ${d}`, `m < ${-d}`, `m \\ge ${d}`],
    `$y' = \\frac{${d} - m}{(${poly([1, d])})^2}$. Hàm số đồng biến trên từng khoảng xác định khi $y' > 0 \\Leftrightarrow ${d} - m > 0 \\Leftrightarrow m < ${d}$ (không lấy dấu bằng vì khi đó hàm số là hằng).`);
}

// Bài 1 (phần 2). Cực trị của hàm số
function cuctri(lv) {
  if (lv < 3) {
    const K = cubic(), xCD = K.a > 0 ? K.x1 : K.x2, xCT = K.a > 0 ? K.x2 : K.x1, yCD = K.f(xCD), yCT = K.f(xCT), t = ri(0, 3);
    const Q = [['điểm cực đại', xCD, [xCT, yCD, yCT]], ['điểm cực tiểu', xCT, [xCD, yCT, yCD]], ['giá trị cực đại', yCD, [yCT, xCD, xCT]], ['giá trị cực tiểu', yCT, [yCD, xCT, xCD]]][t];
    const src = lv === 1 ? 'có bảng biến thiên như hình' : `$y = ${poly(K.c)}$`;
    return mc(`Cho hàm số ${lv === 1 ? '$y = f(x)$ ' : ''}${src}. ${Q[0][0].toUpperCase() + Q[0].slice(1)} của hàm số là`, Q[1], Q[2].concat([Q[1] + 1, -Q[1]]),
      `${lv === 2 ? `$y' = ${poly([3 * K.a, 2 * K.c[1], K.c[2]])}$, $y' = 0 \\Leftrightarrow x = ${K.x1}$ hoặc $x = ${K.x2}$. ` : ''}$y'$ đổi dấu từ $+$ sang $-$ tại $x = ${xCD}$ nên hàm số đạt cực đại tại $x = ${xCD}$, $y_{CĐ} = ${yCD}$; đổi dấu từ $-$ sang $+$ tại $x = ${xCT}$ nên đạt cực tiểu tại $x = ${xCT}$, $y_{CT} = ${yCT}$. Phân biệt: "điểm cực trị" là giá trị $x$, "giá trị cực trị" là giá trị $y$.`,
      lv === 1 ? bbtOf(K) : null, (v) => (t < 2 ? `$x = ${v}$` : `$${v}$`));
  }
  if (Math.random() < 0.5) {
    const x0 = ri(1, 4), m = x0 * x0;
    return mc(`Tìm $m$ để hàm số $y = x^3 - 3mx + 1$ đạt cực tiểu tại $x = ${x0}$.`, m, [-m, x0, 2 * x0, m + 1],
      `$y' = 3x^2 - 3m$, $y'(${x0}) = 0 \\Leftrightarrow ${3 * x0 * x0} - 3m = 0 \\Leftrightarrow m = ${m}$. Khi đó $y'' = 6x$, $y''(${x0}) = ${6 * x0} > 0$ nên $x = ${x0}$ là điểm cực tiểu.`, null, (v) => `$m = ${v}$`);
  }
  const b = nz(-3, 3), M = 3 * b * b;
  return mc(`Tìm tất cả giá trị của $m$ để hàm số $y = x^3 ${b > 0 ? '+' : '-'} ${Math.abs(3 * b)}x^2 + mx$ có hai điểm cực trị.`, `m < ${M}`, [`m \\le ${M}`, `m > ${M}`, `m < ${9 * b * b}`, `m \\ge ${M}`],
    `$y' = 3x^2 ${b > 0 ? '+' : '-'} ${Math.abs(6 * b)}x + m$. Hàm số có hai cực trị khi $y' = 0$ có hai nghiệm phân biệt: $\\Delta' = ${9 * b * b} - 3m > 0 \\Leftrightarrow m < ${M}$.`);
}

// Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số
function gtlnnn(lv) {
  const big = Math.random() < 0.5, W = big ? 'lớn' : 'nhỏ';
  if (lv === 1) {
    const h = ri(-3, 3), c = ri(-5, 5), lo = h - ri(1, 3), hi = h + ri(1, 3), f = (x) => x * x - 2 * h * x + c, vals = [f(lo), f(h), f(hi)], ans = big ? Math.max(...vals) : Math.min(...vals);
    return mc(`Giá trị ${W} nhất của hàm số $y = ${poly([1, -2 * h, c])}$ trên đoạn $[${lo}; ${hi}]$ là`, ans, [big ? f(h) : Math.max(f(lo), f(hi)), f(lo) === ans ? f(hi) : f(lo), c, ans + 1],
      `$y' = 2x ${h > 0 ? '-' : '+'} ${Math.abs(2 * h)}$, $y' = 0 \\Leftrightarrow x = ${h} \\in [${lo}; ${hi}]$. $f(${lo}) = ${f(lo)}$, $f(${h}) = ${f(h)}$, $f(${hi}) = ${f(hi)}$. Giá trị ${W} nhất là $${ans}$.`);
  }
  if (lv === 2) {
    const k = ri(1, 2), c = ri(-5, 5), m = ri(k + 1, k + 2), f = (x) => x ** 3 - 3 * k * k * x + c, vals = [f(0), f(k), f(m)], ans = big ? Math.max(...vals) : Math.min(...vals);
    return mc(`Giá trị ${W} nhất của hàm số $y = ${poly([1, 0, -3 * k * k, c])}$ trên đoạn $[0; ${m}]$ là`, ans, [f(-k), big ? Math.min(...vals) : Math.max(...vals), vals.find((v) => v !== ans && v !== Math.min(...vals) && v !== Math.max(...vals)) ?? ans + 2, ans - 1],
      `$y' = 3x^2 - ${3 * k * k} = 0 \\Leftrightarrow x = \\pm ${k}$; chỉ $x = ${k} \\in [0; ${m}]$. $f(0) = ${f(0)}$, $f(${k}) = ${f(k)}$, $f(${m}) = ${f(m)}$. Giá trị ${W} nhất là $${ans}$ (không xét $x = -${k}$ vì nằm ngoài đoạn).`);
  }
  const k = ri(2, 5);
  if (big) return mc(`Giá trị lớn nhất của hàm số $y = x + \\frac{${k * k}}{x}$ trên đoạn $[1; ${k * k}]$ là`, 1 + k * k, [2 * k, k * k, k + k * k, 2 + k * k],
    `$y' = 1 - \\frac{${k * k}}{x^2} = 0 \\Leftrightarrow x = ${k}$ (trên đoạn đang xét). $f(1) = ${1 + k * k}$, $f(${k}) = ${2 * k}$, $f(${k * k}) = ${k * k} + 1 = ${1 + k * k}$. Giá trị lớn nhất là $${1 + k * k}$.`);
  return mc(`Giá trị nhỏ nhất của hàm số $y = x + \\frac{${k * k}}{x}$ trên khoảng $(0; +\\infty)$ là`, 2 * k, [k, k * k, 1 + k * k, 2 * k * k],
    `$y' = 1 - \\frac{${k * k}}{x^2} = 0 \\Leftrightarrow x = ${k}$ ($x > 0$). $y'$ đổi dấu từ âm sang dương tại $x = ${k}$ nên giá trị nhỏ nhất là $f(${k}) = ${k} + ${k} = ${2 * k}$.`);
}

// Bài 3. Đường tiệm cận của đồ thị hàm số
function tiemcan(lv) {
  const a = nz(-4, 4), b = ri(-6, 6), c = nz(-3, 3), d = ri(-6, 6);
  if (a * d === b * c) throw new Error('lại');
  const F = `y = \\frac{${poly([a, b])}}{${poly([c, d])}}`, TCD = `x = ${fr(-d, c)}`, TCN = `y = ${fr(a, c)}`;
  if (lv === 1) {
    if (Math.random() < 0.5) return mc(`Tiệm cận đứng của đồ thị hàm số $${F}$ là`, TCD, [`x = ${fr(d, c)}`, TCN, `x = ${fr(a, c)}`, `x = ${fr(-b, a)}`],
      `Mẫu bằng 0 khi $x = ${fr(-d, c)}$ và tử khác 0 tại đó nên tiệm cận đứng là $${TCD}$.`);
    return mc(`Tiệm cận ngang của đồ thị hàm số $${F}$ là`, TCN, [`y = ${fr(-a, c)}`, `y = ${fr(b, d || 1)}`, TCD, `y = ${fr(c, a)}`],
      `$\\lim_{x \\to \\pm\\infty} y = \\frac{${a}}{${c}} = ${fr(a, c)}$ nên tiệm cận ngang là $${TCN}$.`);
  }
  if (lv === 2) {
    let pp, q; do { pp = ri(-4, 4); q = ri(-4, 4); } while (pp >= q);
    const cancel = Math.random() < 0.4, r = cancel ? pick([pp, q]) : ri(-5, 5); if (!cancel && (r === pp || r === q)) throw new Error('lại');
    const n = cancel ? 2 : 3;
    return mc(`Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y = \\frac{${poly([1, -r])}}{${poly([1, -(pp + q), pp * q])}}$ là`, n, [n === 2 ? 3 : 2, 1, 4],
      `Mẫu $= (${poly([1, -pp])})(${poly([1, -q])})$. ${cancel ? `Tử $${poly([1, -r])}$ triệt tiêu với một thừa số ở mẫu nên chỉ còn 1 tiệm cận đứng` : `Tử khác 0 tại $x = ${pp}$ và $x = ${q}$ nên có 2 tiệm cận đứng`}. Bậc tử nhỏ hơn bậc mẫu nên có tiệm cận ngang $y = 0$. Tổng cộng $${n}$ đường.`);
  }
  const A = nz(-3, 3), B = ri(-5, 5), C = ri(-6, 6), dd = nz(-4, 4), rem = A * dd * dd - B * dd + C; if (!rem) throw new Error('lại');
  return mc(`Tiệm cận xiên của đồ thị hàm số $y = \\frac{${poly([A, B, C])}}{${poly([1, dd])}}$ là`, yeq(poly([A, B - A * dd])), [yeq(poly([A, B])), yeq(poly([A, B + A * dd])), yeq(poly([1, B - A * dd])), `x = ${-dd}`],
    `Chia đa thức: $${poly([A, B, C])} = (${poly([1, dd])})(${poly([A, B - A * dd])}) + ${p(rem)}$, nên $y = ${poly([A, B - A * dd])} + \\frac{${rem}}{${poly([1, dd])}}$. Tiệm cận xiên là $y = ${poly([A, B - A * dd])}$.`);
}

// Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số
function khaosat(lv) {
  if (lv === 1) {
    const a = pick([1, -1]), d = ri(-2, 2), C = [a, 0, -3 * a, d], yr = [Math.min(d - 2 * Math.abs(a), d - 2) - 2, Math.max(d + 2, d + 2 * Math.abs(a)) + 2];
    return mc('Đường cong trong hình là đồ thị của hàm số nào dưới đây?', yeq(poly(C)), [yeq(poly([-a, 0, 3 * a, d])), yeq(poly([a, 0, 3 * a, d])), yeq(poly([a, -3 * a, 0, d])), yeq(poly([a, 0, d]))],
      `Đồ thị có ${a > 0 ? 'nhánh cuối đi lên nên hệ số $a > 0$' : 'nhánh cuối đi xuống nên hệ số $a < 0$'}; có hai điểm cực trị tại $x = \\pm 1$ và cắt trục $Oy$ tại $(0; ${d})$. Chỉ hàm số $y = ${poly(C)}$ thoả mãn ($y' = ${poly([3 * a, 0, -3 * a])}$ có nghiệm $x = \\pm 1$).`,
      { kind: 'coord', data: { x: [-3, 3], y: yr, curves: [{ poly: C }], pts: [{ x: -1, y: d + 2 * a }, { x: 1, y: d - 2 * a }, { x: 0, y: d }] } });
  }
  if (lv === 2) {
    let b, d; do { b = ri(-3, 3); d = nz(-3, 3); } while (b === d || b === -d || !b);
    const F = (x, y) => `y = \\frac{${poly([1, x])}}{${poly([1, y])}}`;
    return mc('Đường cong trong hình là đồ thị của hàm số nào dưới đây?', F(b, d), [F(b, -d), F(-b, d), `y = \\frac{${poly([2, b])}}{${poly([1, d])}}`],
      `Đồ thị có tiệm cận đứng $x = ${-d}$, tiệm cận ngang $y = 1$ và cắt trục $Ox$ tại điểm $(${-b}; 0)$ nên hàm số là $${F(b, d)}$.`,
      { kind: 'coord', data: { x: [-6, 6], y: [-5, 6], curves: [{ rat: [1, b, 1, d] }, { vl: -d }, { hl: 1 }], pts: [{ x: -b, y: 0, l: `(${-b}; 0)` }] } });
  }
  const K = cubic(), lo = Math.min(K.y1, K.y2), hi = Math.max(K.y1, K.y2);
  if (Math.random() < 0.5) {
    const m = pick([ri(lo + 1, hi - 1), lo, hi, hi + ri(1, 3), lo - ri(1, 3)]), n = m > lo && m < hi ? 3 : m === lo || m === hi ? 2 : 1;
    if (hi - lo < 2 && n === 3) throw new Error('lại');
    return mc(`Cho hàm số $y = f(x)$ có bảng biến thiên như hình. Số nghiệm thực của phương trình $f(x) = ${m}$ là`, n, [1, 2, 3, 0].filter((x) => x !== n),
      `Số nghiệm bằng số giao điểm của đồ thị với đường thẳng $y = ${m}$. Giá trị cực trị là $${hi}$ và $${lo}$; ${n === 3 ? `$${lo} < ${m} < ${hi}$ nên có 3 giao điểm` : n === 2 ? 'đường thẳng đi qua một điểm cực trị nên có 2 giao điểm' : 'đường thẳng nằm ngoài khoảng giữa hai giá trị cực trị nên có 1 giao điểm'}.`, bbtOf(K));
  }
  if (hi - lo < 2) throw new Error('lại');
  return mc('Cho hàm số $y = f(x)$ có bảng biến thiên như hình. Phương trình $f(x) = m$ có ba nghiệm phân biệt khi và chỉ khi', `${lo} < m < ${hi}`, [`${lo} \\le m \\le ${hi}`, `m > ${hi}`, `m < ${lo}`, `${Math.min(K.x1, K.x2)} < m < ${Math.max(K.x1, K.x2)}`],
    `Đường thẳng $y = m$ cắt đồ thị tại 3 điểm khi nằm giữa giá trị cực tiểu $${lo}$ và giá trị cực đại $${hi}$: $${lo} < m < ${hi}$.`, bbtOf(K));
}

// Bài 5. Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn
function uddh(lv) {
  if (lv === 1) {
    const k = ri(1, 5);
    return mc(`Một vật chuyển động theo quy luật $s(t) = -t^3 + ${3 * k}t^2$ ($t$ tính bằng giây, $s$ tính bằng mét). Vận tốc lớn nhất của vật trong khoảng $${2 * k}$ giây đầu là`, 3 * k * k, [2 * k ** 3, 6 * k, 9 * k * k, 4 * k ** 3],
      `$v(t) = s'(t) = -3t^2 + ${6 * k}t$, $v'(t) = -6t + ${6 * k} = 0 \\Leftrightarrow t = ${k}$. $v(${k}) = ${3 * k * k}$ là giá trị lớn nhất (m/s).`, null, (v) => `$${v}$ m/s`);
  }
  if (lv === 2) {
    const t = ri(1, 5), a = 6 * t;
    return mc(`Từ một tấm bìa hình vuông cạnh $${a}$ cm, người ta cắt ở bốn góc bốn hình vuông bằng nhau cạnh $x$ cm rồi gập lại thành một hộp không nắp. Thể tích lớn nhất của hộp là`, 16 * t ** 3,
      [(a * a * a) / 27, 2 * t * (a - 4 * t) ** 2, 8 * t ** 3, 27 * t ** 3].filter((v) => Number.isInteger(v)),
      `$V(x) = x(${a} - 2x)^2$ với $0 < x < ${a / 2}$. $V'(x) = (${a} - 2x)(${a} - 6x) = 0 \\Leftrightarrow x = ${t}$ (loại $x = ${a / 2}$). $V(${t}) = ${t} \\cdot ${4 * t}^2 = ${16 * t ** 3}$ (cm³).`, null, (v) => `$${v}$ cm³`);
  }
  const t = ri(5, 30), L = 4 * t;
  return mc(`Bác An có ${L} m lưới, muốn rào một mảnh vườn hình chữ nhật dọc bờ sông (cạnh dọc bờ sông không cần rào). Diện tích lớn nhất bác có thể rào được là`, 2 * t * t, [t * t, (L * L) / 16, 4 * t * t, 3 * t * t],
    `Gọi $x$ là cạnh vuông góc với bờ sông, cạnh song song bờ sông dài $${L} - 2x$. $S(x) = x(${L} - 2x)$, $S'(x) = ${L} - 4x = 0 \\Leftrightarrow x = ${t}$. $S_{max} = ${t} \\cdot ${2 * t} = ${2 * t * t}$ (m²).`, null, (v) => `$${v}$ m²`);
}

/* ===================== CHƯƠNG II. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN ===================== */
const CUBEP = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], "A'": [0, 0, 1], "B'": [1, 0, 1], "C'": [1, 1, 1], "D'": [0, 1, 1] };
const CUBEFIG = (P = CUBEP, k = 2.6) => ({ kind: 'space', data: { P: Object.fromEntries(Object.entries(P).map(([n, v]) => [n, v.map((x) => x * k)])),
  seg: ["AB", "BC", "CC'", "C'D'", "D'A'", "A'A", "A'B'", "B'C'", "BB'"], hid: ["AD", "DC", "DD'"] } });
// Bài 6. Vectơ trong không gian
function vtkg(lv) {
  if (lv === 1) {
    const L = [["\\vec{AB} + \\vec{AD} + \\vec{AA'}", "AC'"], ["\\vec{AB} + \\vec{AD}", 'AC'], ["\\vec{AB} + \\vec{BC} + \\vec{CC'}", "AC'"], ["\\vec{BA} + \\vec{BC} + \\vec{BB'}", "BD'"], ["\\vec{AB} + \\vec{AA'}", "AB'"], ["\\vec{DA} + \\vec{DC} + \\vec{DD'}", "DB'"]];
    const [e, a] = pick(L), wr = ["AC'", 'AC', "BD'", "AB'", "DB'", "CA'", "A'C"].filter((x) => x !== a);
    return mc(`Cho hình hộp $ABCD.A'B'C'D'$. Khẳng định nào sau đây đúng?`, `$${e} = \\vec{${a}}$`, shuffle(wr).slice(0, 3).map((x) => `$${e} = \\vec{${x}}$`),
      "Quy tắc hình hộp: $\\vec{AB} + \\vec{AD} + \\vec{AA'} = \\vec{AC'}$ (tương tự tại các đỉnh khác), cùng với quy tắc ba điểm và quy tắc hình bình hành.", CUBEFIG({ A: [0, 0, 0], B: [1.2, 0, 0], C: [1.4, 1, 0], D: [0.2, 1, 0], "A'": [0, 0, 1], "B'": [1.2, 0, 1], "C'": [1.4, 1, 1], "D'": [0.2, 1, 1] }), txt);
  }
  if (lv === 2) {
    const k = pick([3, 4]);
    if (k === 3) return mc('Cho tứ diện $ABCD$, $G$ là trọng tâm tam giác $BCD$. Khẳng định nào sau đây đúng?', '$\\vec{AB} + \\vec{AC} + \\vec{AD} = 3\\vec{AG}$',
      ['$\\vec{AB} + \\vec{AC} + \\vec{AD} = \\vec{AG}$', '$\\vec{AB} + \\vec{AC} + \\vec{AD} = 2\\vec{AG}$', '$\\vec{AB} + \\vec{AC} + \\vec{AD} = 4\\vec{AG}$'],
      '$\\vec{AB} + \\vec{AC} + \\vec{AD} = 3\\vec{AG} + (\\vec{GB} + \\vec{GC} + \\vec{GD}) = 3\\vec{AG}$ vì $G$ là trọng tâm tam giác $BCD$.', null, txt);
    return mc('Cho tứ diện $ABCD$, $M$, $N$ lần lượt là trung điểm của $AB$ và $CD$. Khẳng định nào sau đây đúng?', '$\\vec{AC} + \\vec{BD} = 2\\vec{MN}$',
      ['$\\vec{AC} + \\vec{BD} = \\vec{MN}$', '$\\vec{AC} + \\vec{BD} = -2\\vec{MN}$', '$\\vec{AC} - \\vec{BD} = 2\\vec{MN}$'],
      '$\\vec{MN} = \\vec{MA} + \\vec{AC} + \\vec{CN}$ và $\\vec{MN} = \\vec{MB} + \\vec{BD} + \\vec{DN}$. Cộng lại, với $\\vec{MA} + \\vec{MB} = \\vec{0}$, $\\vec{CN} + \\vec{DN} = \\vec{0}$, được $2\\vec{MN} = \\vec{AC} + \\vec{BD}$.', null, txt);
  }
  const names = Object.keys(CUBEP);
  let u, v, U, V;
  do { u = shuffle(names.slice()).slice(0, 2); v = shuffle(names.slice()).slice(0, 2); U = CUBEP[u[1]].map((x, i) => x - CUBEP[u[0]][i]); V = CUBEP[v[1]].map((x, i) => x - CUBEP[v[0]][i]); } while (u.join() === v.join());
  const k = U[0] * V[0] + U[1] * V[1] + U[2] * V[2], S = (n) => (n === 0 ? '0' : n === 1 ? 'a^2' : n === -1 ? '-a^2' : `${n}a^2`);
  return mc(`Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $a$. Tích vô hướng $\\vec{${u.join('')}} \\cdot \\vec{${v.join('')}}$ bằng`, S(k), [S(-k), S(k + 1), S(k === 0 ? 2 : 0), 'a^2\\sqrt{2}'].filter((x) => x !== S(k)),
    `Chọn hệ trục $Oxyz$ với $A$ là gốc, các cạnh $AB$, $AD$, $AA'$ trên các trục: $\\vec{${u.join('')}} = a(${U.join('; ')})$, $\\vec{${v.join('')}} = a(${V.join('; ')})$. Tích vô hướng $= a^2(${U.map((x, i) => `${p(x)} \\cdot ${p(V[i])}`).join(' + ')}) = ${S(k)}$.`, CUBEFIG());
}

// Bài 7. Hệ trục toạ độ trong không gian
function toadokg(lv) {
  const x = nz(-6, 6), y = nz(-6, 6), z = nz(-6, 6), M = `M${pt3(x, y, z)}`;
  if (lv === 1) {
    const T = [['mặt phẳng $(Oxy)$', pt3(x, y, 0)], ['mặt phẳng $(Oyz)$', pt3(0, y, z)], ['mặt phẳng $(Oxz)$', pt3(x, 0, z)], ['trục $Ox$', pt3(x, 0, 0)], ['trục $Oy$', pt3(0, y, 0)], ['trục $Oz$', pt3(0, 0, z)]];
    const [w, a] = pick(T);
    return mc(`Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $${M}$ trên ${w} là điểm có toạ độ`, a, T.map((t) => t[1]).filter((t) => t !== a).concat([pt3(-x, -y, -z)]),
      `Chiếu lên ${w} thì giữ nguyên các toạ độ ứng với ${w.includes('trục') ? 'trục đó' : 'hai trục nằm trong mặt phẳng'}, các toạ độ còn lại bằng 0: được $${a}$.`);
  }
  if (lv === 2) {
    const T = [['mặt phẳng $(Oxy)$', pt3(x, y, -z)], ['mặt phẳng $(Oyz)$', pt3(-x, y, z)], ['gốc toạ độ $O$', pt3(-x, -y, -z)], ['trục $Ox$', pt3(x, -y, -z)], ['trục $Oz$', pt3(-x, -y, z)]];
    const [w, a] = pick(T);
    return mc(`Trong không gian $Oxyz$, điểm đối xứng với $${M}$ qua ${w} có toạ độ là`, a, T.map((t) => t[1]).filter((t) => t !== a).concat([pt3(x, y, 0)]),
      `Đối xứng qua ${w}: ${w.includes('gốc') ? 'đổi dấu cả ba toạ độ' : w.includes('trục') ? 'giữ toạ độ ứng với trục đó, đổi dấu hai toạ độ còn lại' : 'giữ hai toạ độ trong mặt phẳng, đổi dấu toạ độ còn lại'}: $${a}$.`);
  }
  const t = ri(0, 2);
  if (t === 0) return mc(`Trong không gian $Oxyz$, khoảng cách từ điểm $${M}$ đến trục $Oz$ bằng`, rad(x * x + y * y), [String(Math.abs(z)), rad(x * x + y * y + z * z), rad(y * y + z * z), String(Math.abs(x) + Math.abs(y))],
    `Hình chiếu của $M$ trên $Oz$ là $H${pt3(0, 0, z)}$; $MH = \\sqrt{x^2 + y^2} = \\sqrt{${x * x} + ${y * y}} = ${rad(x * x + y * y)}$.`);
  if (t === 1) return mc(`Trong không gian $Oxyz$, khoảng cách từ điểm $${M}$ đến mặt phẳng $(Oxy)$ bằng`, String(Math.abs(z)), [String(z), rad(x * x + y * y), String(Math.abs(x)), rad(x * x + y * y + z * z)],
    `Khoảng cách từ $M$ đến $(Oxy)$ bằng $|z_M| = ${Math.abs(z)}$.`);
  const a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5);
  return mc(`Trong không gian $Oxyz$, cho $\\vec{u} = ${terms([[a, '\\vec{i}'], [b, '\\vec{j}'], [c, '\\vec{k}']])}$. Toạ độ của $\\vec{u}$ là`, pt3(a, b, c), [pt3(-a, -b, -c), pt3(c, b, a), pt3(a, -b, c), pt3(b, a, c)],
    `$\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\Leftrightarrow \\vec{u} = (x; y; z)$ nên $\\vec{u} = ${pt3(a, b, c)}$.`);
}

// Bài 8. Biểu thức toạ độ của các phép toán vectơ
function ptvecto(lv) {
  const V3 = () => [ri(-5, 5), ri(-5, 5), ri(-5, 5)], u = V3(), v = V3();
  if (lv === 1) {
    const m = nz(-3, 3), n = nz(-3, 3), W = (s, t) => pt3(...u.map((x, i) => s * x + t * v[i])), lab = `${m === 1 ? '' : m === -1 ? '-' : m}\\vec{u} ${n < 0 ? '-' : '+'} ${Math.abs(n) === 1 ? '' : Math.abs(n)}\\vec{v}`;
    return mc(`Cho $\\vec{u} = ${pt3(...u)}$, $\\vec{v} = ${pt3(...v)}$. Toạ độ của vectơ $${lab}$ là`, W(m, n), [W(m, -n), W(n, m), W(-m, n), W(1, 1)],
      `Nhân từng toạ độ với hệ số rồi cộng: $${lab} = ${W(m, n)}$.`);
  }
  if (lv === 2) {
    const dot = sum(u.map((x, i) => x * v[i]));
    if (Math.random() < 0.5) return mc(`Cho $\\vec{u} = ${pt3(...u)}$, $\\vec{v} = ${pt3(...v)}$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng`, dot, [-dot, sum(u) + sum(v), dot + 1, u[0] * v[0] - u[1] * v[1] + u[2] * v[2]],
      `$\\vec{u} \\cdot \\vec{v} = ${u.map((x, i) => `${p(x)} \\cdot ${p(v[i])}`).join(' + ')} = ${dot}$.`);
    const L = sum(u.map((x) => x * x)); if (!L) throw new Error('lại');
    return mc(`Cho $\\vec{u} = ${pt3(...u)}$. Độ dài của $\\vec{u}$ bằng`, rad(L), [String(L), String(Math.abs(u[0]) + Math.abs(u[1]) + Math.abs(u[2])), rad(L + 1), rad(Math.abs(sum(u.map((x) => x * Math.abs(x))))) || '1'],
      `$|\\vec{u}| = \\sqrt{${u.map((x) => `${p(x)}^2`).join(' + ')}} = ${rad(L)}$.`);
  }
  if (Math.random() < 0.5) {
    const a = nz(-4, 4), b = ri(-5, 5), c = ri(-5, 5), e = ri(-5, 5), g = ri(-5, 5); // u = (a; b; c), v = (m; e; g): am + be + cg = 0
    if ((b * e + c * g) % a) throw new Error('lại');
    const m = -(b * e + c * g) / a;
    return mc(`Cho $\\vec{u} = ${pt3(a, b, c)}$ và $\\vec{v} = (m; ${e}; ${g})$. Tìm $m$ để $\\vec{u} \\perp \\vec{v}$.`, m, [-m, m + 1, m - 2], `$\\vec{u} \\cdot \\vec{v} = ${a}m + ${p(b)} \\cdot ${p(e)} + ${p(c)} \\cdot ${p(g)} = 0 \\Leftrightarrow m = ${m}$.`, null, (x) => `$m = ${x}$`);
  }
  const A = V3(), B = V3(), C = [3 * ri(-2, 2) - A[0] - B[0], 3 * ri(-2, 2) - A[1] - B[1], 3 * ri(-2, 2) - A[2] - B[2]], G = A.map((x, i) => (x + B[i] + C[i]) / 3);
  return mc(`Cho tam giác $ABC$ với $A${pt3(...A)}$, $B${pt3(...B)}$, $C${pt3(...C)}$. Toạ độ trọng tâm $G$ là`, `G${pt3(...G)}`, [`G${pt3(...G.map((x) => 3 * x))}`, `G${pt3(...G.map((x) => -x))}`, `G${pt3(G[1], G[0], G[2])}`],
    `$G = \\left(\\frac{x_A + x_B + x_C}{3}; \\frac{y_A + y_B + y_C}{3}; \\frac{z_A + z_B + z_C}{3}\\right) = ${pt3(...G)}$.`);
}

/* ===================== CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO MỨC ĐỘ PHÂN TÁN CỦA MẪU SỐ LIỆU GHÉP NHÓM ===================== */
function groups(k = 5) {
  const h = pick([2, 4, 5, 10]), a0 = h * ri(0, 15), n = pick([20, 30, 40, 50]), cuts = shuffle(range(1, n - 1)).slice(0, k - 1).sort((x, y) => x - y);
  const f = [cuts[0], ...cuts.slice(1).map((x, i) => x - cuts[i]), n - cuts[k - 2]], L = range(0, k - 1).map((i) => a0 + i * h);
  return { h, n, f, L, label: L.map((l) => `[${l}; ${l + h})`), fig: { kind: 'table', data: { rows: [['Nhóm', ...L.map((l) => `[${l}; ${l + h})`)], ['Tần số', ...f.map(String)]] } } };
}
const quartile = (G, t) => { let k = 0, C = 0; const need = (t * G.n) / 4; while (C + G.f[k] < need) { C += G.f[k]; k++; } return { v: G.L[k] + ((need - C) / G.f[k]) * G.h, k, C }; };
// Bài 9. Khoảng biến thiên và khoảng tứ phân vị
function khoangtu(lv) {
  const G = groups();
  if (lv === 1) return mc('Cho mẫu số liệu ghép nhóm như bảng. Khoảng biến thiên của mẫu số liệu là', G.L[4] + G.h - G.L[0], [G.L[4] - G.L[0], G.h, Math.max(...G.f) - Math.min(...G.f), G.L[4] + G.h],
    `Khoảng biến thiên $R$ = đầu mút phải của nhóm cuối − đầu mút trái của nhóm đầu $= ${G.L[4] + G.h} - ${G.L[0]} = ${G.L[4] + G.h - G.L[0]}$.`, G.fig);
  const q1 = quartile(G, 1), q3 = quartile(G, 3);
  if (lv === 2) {
    const first = Math.random() < 0.5, Q = first ? q1 : q3, t = first ? 1 : 3;
    return mc(`Cho mẫu số liệu ghép nhóm như bảng. Tứ phân vị thứ ${first ? 'nhất $Q_1$' : 'ba $Q_3$'} (làm tròn đến hàng phần trăm) là`, r2(Q.v), [r2((first ? q3 : q1).v), r2(G.L[Q.k] + G.h / 2), r2(G.L[Q.k] + ((t * G.n) / 4 / G.f[Q.k]) * G.h), r2(Q.v + G.h)],
      `$\\frac{${t === 1 ? '' : 3}n}{4} = ${r2((t * G.n) / 4)}$, nhóm chứa $Q_${t}$ là $${G.label[Q.k]}$ ($u_m = ${G.L[Q.k]}$, $n_m = ${G.f[Q.k]}$, $C = ${Q.C}$, $h = ${G.h}$). $Q_${t} = u_m + \\frac{\\frac{${t === 1 ? '' : 3}n}{4} - C}{n_m} \\cdot h \\approx ${r2(Q.v)}$.`, G.fig);
  }
  return mc('Cho mẫu số liệu ghép nhóm như bảng. Khoảng tứ phân vị $\\Delta_Q$ (làm tròn đến hàng phần trăm) là', r2(q3.v - q1.v), [r2(q3.v), r2(q1.v), r2(G.L[4] + G.h - G.L[0]), r2((q3.v - q1.v) / 2)],
    `$Q_1 \\approx ${r2(q1.v)}$ (nhóm $${G.label[q1.k]}$), $Q_3 \\approx ${r2(q3.v)}$ (nhóm $${G.label[q3.k]}$). $\\Delta_Q = Q_3 - Q_1 \\approx ${r2(q3.v - q1.v)}$.`, G.fig);
}

// Bài 10. Phương sai và độ lệch chuẩn
function phuongsai(lv) {
  if (lv === 1) {
    for (;;) {
      const h = pick([2, 4, 10]), a0 = h * ri(0, 6), f = [ri(1, 9), ri(1, 9), ri(1, 9)], n = sum(f), m = [0, 1, 2].map((i) => a0 + h / 2 + i * h);
      const mean = sum(m.map((x, i) => x * f[i])) / n, S = sum(m.map((x, i) => f[i] * (x - mean) ** 2)), v = S / n;
      if (!Number.isInteger(mean * 4) || Math.abs(v * 100 - Math.round(v * 100)) > 1e-9) continue;
      const fig = { kind: 'table', data: { rows: [['Nhóm', ...m.map((x) => `[${x - h / 2}; ${x + h / 2})`)], ['Tần số', ...f.map(String)]] } };
      return mc('Cho mẫu số liệu ghép nhóm như bảng. Phương sai của mẫu số liệu là', r2(v), [r2(Math.sqrt(v)), r2(S / (n - 1)), r2(S), r2(v + h)],
        `Giá trị đại diện: $${m.join('; ')}$. $\\overline{x} = ${r2(mean)}$. $s^2 = \\frac{1}{n}\\sum n_i(x_i - \\overline{x})^2 = \\frac{${r2(S)}}{${n}} = ${r2(v)}$.`, fig);
    }
  }
  const G = groups(), m = G.L.map((l) => l + G.h / 2), mean = sum(m.map((x, i) => x * G.f[i])) / G.n, v = sum(m.map((x, i) => G.f[i] * x * x)) / G.n - mean * mean, s = Math.sqrt(v);
  if (lv === 2) return mc('Cho mẫu số liệu ghép nhóm như bảng. Độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm) là', r2(s), [r2(v), r2(s * Math.sqrt(G.n / (G.n - 1)) + 0.05), r2(s + 1), r2(mean)],
    `$\\overline{x} = \\frac{1}{n}\\sum n_i x_i \\approx ${r2(mean)}$. $s^2 = \\frac{1}{n}\\sum n_i x_i^2 - \\overline{x}^2 \\approx ${r2(v)}$. Độ lệch chuẩn $s = \\sqrt{s^2} \\approx ${r2(s)}$.`, G.fig);
  const sA = ri(3, 9) + ri(0, 9) / 10, sB = sA + pick([-1, 1]) * (ri(5, 25) / 10), A = r2(sA), B = r2(sB), less = sA < sB ? 'A' : 'B';
  return mc(`Điểm thi của hai lớp A và B có cùng điểm trung bình, độ lệch chuẩn lần lượt là $s_A = ${A}$ và $s_B = ${B}$. Khẳng định nào sau đây đúng?`, `Điểm của lớp ${less} đồng đều hơn`,
    [`Điểm của lớp ${less === 'A' ? 'B' : 'A'} đồng đều hơn`, 'Điểm của hai lớp đồng đều như nhau', `Lớp ${less} có điểm trung bình cao hơn`],
    `Độ lệch chuẩn càng nhỏ thì số liệu càng tập trung quanh số trung bình (đồng đều hơn). Vì $s_${less} < s_${less === 'A' ? 'B' : 'A'}$ nên điểm của lớp ${less} đồng đều hơn.`, null, txt);
}

/* ===================== CHƯƠNG IV. NGUYÊN HÀM VÀ TÍCH PHÂN ===================== */
const mono = (c, n, d = 1) => { // (c/d) x^n dạng TeX
  const s = fr(c, d); if (s === '0') return '';
  const x = n === 0 ? '' : n === 1 ? 'x' : `x^{${n}}`;
  if (!x) return s;
  if (s === '1') return x; if (s === '-1') return '-' + x;
  if (s.startsWith('\\frac') || s.startsWith('-\\frac')) return s.replace(/\}$/, '}') + x; // \frac{a}{b}x^n
  return s + x;
};
const joinT = (ts) => ts.filter(Boolean).reduce((acc, t) => (acc ? acc + (t.startsWith('-') ? ` - ${t.slice(1)}` : ` + ${t}`) : t), '') || '0';
// Bài 11. Nguyên hàm
function nguyenham(lv) {
  if (lv === 1) {
    const a = nz(-4, 4), n = ri(1, 4), b = nz(-6, 6), f = joinT([mono(a, n), mono(b, 0)]);
    const F = (A, N, B) => `${joinT([mono(A, N + 1, N + 1), mono(B, 1)])} + C`;
    return mc(`Họ nguyên hàm của hàm số $f(x) = ${f}$ là`, F(a, n, b), [`${joinT([mono(a * n, n - 1), ''])} + C`, `${joinT([mono(a, n + 1), mono(b, 1)])} + C`, `${joinT([mono(a, n + 1, n + 1), mono(b, 0)])} + C`, F(a, n, -b)],
      `$\\int x^n \\, dx = \\frac{x^{n + 1}}{n + 1} + C$ và $\\int k \\, dx = kx + C$: $\\int (${f}) \\, dx = ${F(a, n, b)}$.`);
  }
  if (lv === 2) {
    const k = nz(-4, 4), kk = k === 1 ? '' : k === -1 ? '-' : k, nk = -k === 1 ? '' : -k === -1 ? '-' : -k;
    const T = [[`${kk}\\cos x`, `${kk}\\sin x + C`, [`${nk}\\sin x + C`, `${kk}\\cos x + C`, `${nk}\\cos x + C`]],
      [`${kk}\\sin x`, `${nk}\\cos x + C`, [`${kk}\\cos x + C`, `${nk}\\sin x + C`, `${kk}\\sin x + C`]],
      [`${kk}e^x`, `${kk}e^x + C`, [`${kk}xe^{x} + C`, `${kk}e^{x + 1} + C`, `${kk}\\ln x + C`]],
      [`\\frac{${k}}{x}`, `${kk}\\ln|x| + C`, [`\\frac{${-k}}{x^2} + C`, `${kk}e^x + C`, `${kk}\\ln x^2 + C`]],
      [`\\frac{${k}}{\\cos^2 x}`, `${kk}\\tan x + C`, [`${nk}\\tan x + C`, `${kk}\\cot x + C`, `${nk}\\cot x + C`]],
      ['2^x', '\\frac{2^x}{\\ln 2} + C', ['2^x \\ln 2 + C', '\\frac{2^{x + 1}}{x + 1} + C', '2^x + C']]];
    const [f, ans, w] = pick(T);
    return mc(`Họ nguyên hàm của hàm số $f(x) = ${f}$ là`, ans, w,
      'Bảng nguyên hàm: $\\int \\cos x \\, dx = \\sin x + C$; $\\int \\sin x \\, dx = -\\cos x + C$; $\\int e^x dx = e^x + C$; $\\int \\frac{1}{x} dx = \\ln|x| + C$; $\\int \\frac{1}{\\cos^2 x} dx = \\tan x + C$; $\\int a^x dx = \\frac{a^x}{\\ln a} + C$.');
  }
  const b = ri(-5, 5), c = ri(-5, 5), t = nz(-3, 3), x0 = ri(-2, 2), y0 = ri(-5, 5), F = (x) => x * x + b * x + (y0 - x0 * x0 - b * x0);
  return mc(`Biết $F(x)$ là một nguyên hàm của $f(x) = ${poly([2, b])}$ và $F(${x0}) = ${y0}$. Giá trị $F(${t})$ bằng`, F(t), [t * t + b * t, F(t) + c || F(t) + 1, 2 * t + b, F(-t)],
    `$F(x) = x^2 ${b ? (b > 0 ? '+ ' : '- ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x' : ''} + C$. Từ $F(${x0}) = ${y0}$ được $C = ${y0 - x0 * x0 - b * x0}$. Vậy $F(${t}) = ${F(t)}$.`);
}

// Bài 12. Tích phân
function tichphan(lv) {
  if (lv === 1) {
    const a = ri(-2, 1), b = ri(a + 1, 3), pp = ri(-3, 3), q = ri(-4, 4), r = ri(-5, 5), I = (pp * (b ** 3 - a ** 3)) / 3 + (q * (b * b - a * a)) / 2 + r * (b - a);
    const N = 2 * pp * (b ** 3 - a ** 3) + 3 * q * (b * b - a * a) + 6 * r * (b - a);
    if (!pp && !q) throw new Error('lại');
    return mc(`Tính $\\int_{${a}}^{${b}} (${poly([pp, q, r])}) \\, dx$.`, fr(N, 6), [fr(-N, 6), fr(6 * pp * (b * b - a * a) / 2 + 6 * q * (b - a), 6), fr(N + 6 * r * (b - a), 6), fr(N, 3)],
      `$\\int_{${a}}^{${b}} (${poly([pp, q, r])}) dx = \\left(${joinT([mono(pp, 3, 3), mono(q, 2, 2), mono(r, 1)])}\\right) \\big|_{${a}}^{${b}} = ${fr(N, 6)}$.`);
  }
  if (lv === 2) {
    const m = ri(-6, 6), n = ri(-6, 6), a = nz(-3, 3), b = nz(-3, 3);
    if (Math.random() < 0.5) return mc(`Cho $\\int_0^2 f(x) \\, dx = ${m}$ và $\\int_0^2 g(x) \\, dx = ${n}$. Tính $\\int_0^2 [${a === 1 ? '' : a === -1 ? '-' : a}f(x) ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}g(x)] \\, dx$.`,
      a * m + b * n, [a * m - b * n, m + n, a * n + b * m, a * m + b * n + 2], `Tính chất tuyến tính: $${a} \\cdot ${p(m)} + ${p(b)} \\cdot ${p(n)} = ${a * m + b * n}$.`);
    return mc(`Cho $\\int_1^3 f(x) \\, dx = ${m}$ và $\\int_3^5 f(x) \\, dx = ${n}$. Tính $\\int_1^5 f(x) \\, dx$.`, m + n, [m - n, n - m, m * n, 2 * (m + n)],
      `$\\int_1^5 f(x) dx = \\int_1^3 f(x) dx + \\int_3^5 f(x) dx = ${m} + ${p(n)} = ${m + n}$.`);
  }
  const T = [['\\int_0^{\\frac{\\pi}{2}} \\sin x \\, dx', '1', ['0', '-1', '2'], '$= -\\cos x \\big|_0^{\\frac{\\pi}{2}} = -0 + 1 = 1$'],
    ['\\int_0^{\\pi} \\cos x \\, dx', '0', ['1', '2', '-2'], '$= \\sin x \\big|_0^{\\pi} = 0 - 0 = 0$'],
    ['\\int_0^{\\pi} \\sin x \\, dx', '2', ['0', '1', '-2'], '$= -\\cos x \\big|_0^{\\pi} = 1 + 1 = 2$']];
  const k = ri(2, 6);
  T.push([`\\int_1^{e^{${k}}} \\frac{1}{x} \\, dx`, String(k), [`e^{${k}}`, String(k - 1), `e^{${k}} - 1`], `$= \\ln|x| \\big|_1^{e^{${k}}} = ${k} - 0 = ${k}$`]);
  T.push([`\\int_0^{\\ln ${k}} e^x \\, dx`, String(k - 1), [String(k), `\\ln ${k}`, String(k + 1)], `$= e^x \\big|_0^{\\ln ${k}} = ${k} - 1 = ${k - 1}$`]);
  const c = ri(1, 3), L = c + ri(1, 3); // ∫_0^L |x - c| dx = c²/2 + (L - c)²/2
  T.push([`\\int_0^{${L}} |x - ${c}| \\, dx`, fr(c * c + (L - c) ** 2, 2), [fr(L * L, 2), fr(Math.abs((L - c) ** 2 - c * c), 2), fr(L * L - 2 * c * L, 2), String(L * L)], `$= \\int_0^{${c}} (${c} - x) dx + \\int_{${c}}^{${L}} (x - ${c}) dx = ${fr(c * c, 2)} + ${fr((L - c) ** 2, 2)} = ${fr(c * c + (L - c) ** 2, 2)}$`]);
  const [e, a, w, ex] = pick(T);
  return mc(`Tính $${e}$.`, a, w, ex + '.');
}

// Bài 13. Ứng dụng hình học của tích phân
function udtp(lv) {
  if (lv === 1) {
    let r1, r2; do { r1 = ri(-2, 2); r2 = ri(-2, 4); } while (r2 - r1 < 1 || r2 - r1 > 4);
    const d = r2 - r1, S = fr(d ** 3, 6);
    return mc(`Tính diện tích hình phẳng giới hạn bởi parabol $y = ${poly([-1, r1 + r2, -r1 * r2])}$ và trục hoành.`, S, [fr(-(d ** 3), 6), fr(d ** 3, 3), fr(d ** 2, 2), fr(d ** 3, 2)],
      `Hoành độ giao điểm: $x = ${r1}$, $x = ${r2}$. Trên $[${r1}; ${r2}]$ đồ thị nằm trên trục hoành: $S = \\int_{${r1}}^{${r2}} (${poly([-1, r1 + r2, -r1 * r2])}) dx = \\frac{(${r2} - ${p(r1)})^3}{6} = ${S}$.`,
      { kind: 'coord', data: { x: [r1 - 1, r2 + 1], y: [-2, Math.ceil((d * d) / 4) + 1], curves: [{ a: -1, b: r1 + r2, c: -r1 * r2 }], fill: { k: 0, a: r1, b: r2 } } });
  }
  if (lv === 2) {
    const k = nz(-3, 3), S = fr(Math.abs(k) ** 3, 6);
    return mc(`Tính diện tích hình phẳng giới hạn bởi parabol $y = x^2$ và đường thẳng $y = ${cf(k, 1)}x$.`, S, [fr(Math.abs(k) ** 3, 3), fr(k * k, 2), fr(Math.abs(k) ** 3, 2), fr(Math.abs(k) ** 3, 12)],
      `Giao điểm: $x^2 = ${cf(k, 1)}x \\Leftrightarrow x = 0$ hoặc $x = ${k}$. $S = \\left|\\int_{${Math.min(0, k)}}^{${Math.max(0, k)}} (${cf(k, 1)}x - x^2) dx\\right| = \\frac{|${k}|^3}{6} = ${S}$.`,
      { kind: 'coord', data: { x: [Math.min(0, k) - 1, Math.max(0, k) + 1], y: [-1, k * k + 1], curves: [{ a: 1 }, { b: k }] } });
  }
  const b = ri(1, 4), t = ri(0, 2);
  if (t === 0) return mc(`Cho hình phẳng giới hạn bởi đồ thị $y = \\sqrt{x}$, trục hoành và đường thẳng $x = ${b}$. Thể tích khối tròn xoay tạo thành khi quay hình phẳng quanh trục $Ox$ là`, rp(b * b, 2), [fr(b * b, 2), rp(b * b, 1), rp(b ** 3, 3), rp(2 * b, 3)],
    `$V = \\pi \\int_0^{${b}} (\\sqrt{x})^2 dx = \\pi \\int_0^{${b}} x \\, dx = \\pi \\cdot \\frac{${b * b}}{2} = ${rp(b * b, 2)}$.`);
  if (t === 1) return mc(`Cho hình phẳng giới hạn bởi đường thẳng $y = x$, trục hoành và đường thẳng $x = ${b}$. Thể tích khối tròn xoay tạo thành khi quay quanh trục $Ox$ là`, rp(b ** 3, 3), [rp(b * b, 2), fr(b ** 3, 3), rp(b ** 3, 1), rp(b ** 3, 6)],
    `$V = \\pi \\int_0^{${b}} x^2 dx = \\pi \\cdot \\frac{${b ** 3}}{3} = ${rp(b ** 3, 3)}$ (đúng bằng thể tích khối nón bán kính ${b}, chiều cao ${b}).`);
  return mc(`Cho hình phẳng giới hạn bởi parabol $y = x^2$, trục hoành và đường thẳng $x = ${b}$. Thể tích khối tròn xoay tạo thành khi quay quanh trục $Ox$ là`, rp(b ** 5, 5), [rp(b ** 3, 3), fr(b ** 5, 5), rp(b ** 4, 4), rp(b ** 5, 3)],
    `$V = \\pi \\int_0^{${b}} (x^2)^2 dx = \\pi \\int_0^{${b}} x^4 dx = \\pi \\cdot \\frac{${b ** 5}}{5} = ${rp(b ** 5, 5)}$.`);
}

/* ===================== CHƯƠNG V. PHƯƠNG PHÁP TOẠ ĐỘ TRONG KHÔNG GIAN ===================== */
const NL = [[1, 2, 2, 3], [2, 1, 2, 3], [2, 2, 1, 3], [2, 3, 6, 7], [6, 2, 3, 7], [3, 6, 2, 7], [1, 4, 8, 9], [4, 4, 7, 9], [8, 4, 1, 9]];
const sgnv = (v) => v.map((x) => x * pick([1, -1]));
const EP = (v) => `$${eqPlane(...v)}$`;
// Bài 14. Phương trình mặt phẳng
function ptmp(lv) {
  if (lv === 1) {
    const a = ri(-5, 5), b = ri(-5, 5), c = nz(-5, 5), d = ri(-9, 9);
    if (Math.abs(a) === Math.abs(b) || Math.abs(b) === Math.abs(c) || Math.abs(a) === Math.abs(c)) throw new Error('lại');
    return mc(`Trong không gian $Oxyz$, mặt phẳng $(P): ${eqPlane(a, b, c, d)}$ có một vectơ pháp tuyến là`, `\\vec{n} = ${pt3(a, b, c)}`, [`\\vec{n} = ${pt3(a, b, d)}`, `\\vec{n} = ${pt3(b, a, c)}`, `\\vec{n} = ${pt3(a, -b, c)}`, `\\vec{n} = ${pt3(c, b, a)}`],
      `Mặt phẳng $ax + by + cz + d = 0$ có vectơ pháp tuyến $\\vec{n} = (a; b; c) = ${pt3(a, b, c)}$.`);
  }
  if (lv === 2) {
    if (Math.random() < 0.5) {
      const n = [nz(-4, 4), ri(-4, 4), ri(-4, 4)], M = [ri(-4, 4), ri(-4, 4), ri(-4, 4)], d = -sum(n.map((x, i) => x * M[i]));
      return mc(`Trong không gian $Oxyz$, mặt phẳng đi qua $M${pt3(...M)}$ và có vectơ pháp tuyến $\\vec{n} = ${pt3(...n)}$ có phương trình là`, EP([...n, d]), [EP([...n, -d]), EP([...M, -sum(n.map((x, i) => x * M[i]))]), EP([n[0], n[1], n[2], d + n[0]])],
        `$${n[0]}(x - ${p(M[0])}) + ${p(n[1])}(y - ${p(M[1])}) + ${p(n[2])}(z - ${p(M[2])}) = 0 \\Leftrightarrow ${eqPlane(...n, d)}$.`, null, txt);
    }
    const a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5), E = (x, y, z) => `$\\frac{x}{${x}} + \\frac{y}{${y}} + \\frac{z}{${z}} = 1$`;
    return mc(`Trong không gian $Oxyz$, mặt phẳng đi qua ba điểm $A(${a}; 0; 0)$, $B(0; ${b}; 0)$, $C(0; 0; ${c})$ có phương trình là`, E(a, b, c), [E(b, a, c), E(-a, -b, -c), `$\\frac{x}{${a}} + \\frac{y}{${b}} + \\frac{z}{${c}} = 0$`],
      `Phương trình mặt phẳng theo đoạn chắn: $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$ với $A(a; 0; 0)$, $B(0; b; 0)$, $C(0; 0; c)$.`, null, txt);
  }
  const [a0, b0, c0, L] = pick(NL), [a, b, c] = sgnv([a0, b0, c0]), d = ri(-10, 10), M = [ri(-4, 4), ri(-4, 4), ri(-4, 4)], v = a * M[0] + b * M[1] + c * M[2] + d;
  if (!v) throw new Error('lại');
  return mc(`Trong không gian $Oxyz$, khoảng cách từ điểm $M${pt3(...M)}$ đến mặt phẳng $(P): ${eqPlane(a, b, c, d)}$ bằng`, fr(Math.abs(v), L), [fr(Math.abs(v), L * L), String(Math.abs(v)), fr(Math.abs(v - 2 * d), L), fr(Math.abs(v) + L, L)],
    `$d(M, (P)) = \\frac{|${a} \\cdot ${p(M[0])} + ${p(b)} \\cdot ${p(M[1])} + ${p(c)} \\cdot ${p(M[2])} + ${p(d)}|}{\\sqrt{${a * a} + ${b * b} + ${c * c}}} = \\frac{${Math.abs(v)}}{${L}} = ${fr(Math.abs(v), L)}$.`);
}

// Bài 15. Phương trình đường thẳng trong không gian
const param = (P, u) => `\\sysc{x = ${terms([[P[0], ''], [u[0], 't']])}}{y = ${terms([[P[1], ''], [u[1], 't']])}}{z = ${terms([[P[2], ''], [u[2], 't']])}}`;
const canon = (P, u) => ['x', 'y', 'z'].map((v, i) => `\\frac{${poly([1, -P[i]], v)}}{${u[i]}}`).join(' = ');
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function ptdtkg(lv) {
  const P = [ri(-4, 4), ri(-4, 4), ri(-4, 4)], u = [nz(-4, 4), nz(-4, 4), nz(-4, 4)];
  if (lv === 1) {
    const can = Math.random() < 0.5, E = can ? canon(P, u) : param(P, u);
    return mc(`Trong không gian $Oxyz$, đường thẳng $d: ${E}$ có một vectơ chỉ phương là`, `\\vec{u} = ${pt3(...u)}`, [`\\vec{u} = ${pt3(...P)}`, `\\vec{u} = ${pt3(...P.map((x) => -x))}`, `\\vec{u} = ${pt3(u[1], u[0], u[2])}`, `\\vec{u} = ${pt3(-u[0], u[1], u[2])}`],
      can ? `Đường thẳng $\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}$ có vectơ chỉ phương $(a; b; c) = ${pt3(...u)}$.` : `Hệ số của $t$ trong phương trình tham số cho vectơ chỉ phương $\\vec{u} = ${pt3(...u)}$.`);
  }
  if (lv === 2) {
    if (Math.random() < 0.5) return mc(`Trong không gian $Oxyz$, đường thẳng đi qua $M${pt3(...P)}$ và có vectơ chỉ phương $\\vec{u} = ${pt3(...u)}$ có phương trình tham số là`, `$${param(P, u)}$`,
      [`$${param(u, P)}$`, `$${param(P.map((x) => -x), u)}$`, `$${param(P, [u[1], u[0], u[2]])}$`, `$${param(P.map((x, i) => (i ? x : x + 1)), u)}$`],
      `Phương trình tham số $x = x_0 + at$, $y = y_0 + bt$, $z = z_0 + ct$ với $M(x_0; y_0; z_0)$ và $\\vec{u} = (a; b; c)$.`, null, txt);
    const t = nz(-2, 2), on = P.map((x, i) => x + t * u[i]), off = on.map((x, i) => (i === 1 ? x + 1 : x));
    return mc(`Trong không gian $Oxyz$, cho đường thẳng $d: ${canon(P, u)}$. Điểm nào sau đây thuộc $d$?`, `$${pt3(...on)}$`, [`$${pt3(...off)}$`, `$${pt3(...u)}$`, `$${pt3(...P.map((x, i) => x - u[i] + (i === 2 ? 1 : 0)))}$`],
      `Với $t = ${t}$: $x = ${P[0]} + ${p(t)} \\cdot ${p(u[0])} = ${on[0]}$, $y = ${on[1]}$, $z = ${on[2]}$ nên điểm $${pt3(...on)}$ thuộc $d$.`, null, txt);
  }
  const u2b = pick([0, 1, 2]), Q = [ri(-4, 4), ri(-4, 4), ri(-4, 4)];
  let u2 = u2b === 0 ? u.map((x) => 2 * x) : [nz(-4, 4), nz(-4, 4), nz(-4, 4)];
  const n = cross(u, u2), w = Q.map((x, i) => x - P[i]);
  let real;
  if (n.every((x) => x === 0)) real = cross(u, w).every((x) => x === 0) ? 1 : 0;
  else real = n[0] * w[0] + n[1] * w[1] + n[2] * w[2] === 0 ? 2 : 3;
  const pos = ['Song song', 'Trùng nhau', 'Cắt nhau', 'Chéo nhau'];
  return mc(`Trong không gian $Oxyz$, cho hai đường thẳng $d_1: ${param(P, u)}$ và $d_2: ${param(Q, u2).replace(/t/g, "t'")}$. Vị trí tương đối của $d_1$ và $d_2$ là`, pos[real], pos.filter((_, i) => i !== real),
    `$\\vec{u_1} = ${pt3(...u)}$, $\\vec{u_2} = ${pt3(...u2)}$. ${real < 2 ? `Hai vectơ cùng phương; kiểm tra điểm $${pt3(...Q)}$ của $d_2$ ${real === 1 ? 'thuộc' : 'không thuộc'} $d_1$ nên hai đường thẳng ${pos[real].toLowerCase()}.`
      : `Hai vectơ không cùng phương. Xét $[\\vec{u_1}, \\vec{u_2}] = ${pt3(...n)}$ và $\\vec{M_1M_2} = ${pt3(...w)}$: tích vô hướng ${real === 2 ? '$= 0$ nên hai đường thẳng đồng phẳng, cắt nhau' : '$\\ne 0$ nên hai đường thẳng chéo nhau'}.`}`, null, txt);
}

// Bài 16. Công thức tính góc trong không gian
function gockg(lv) {
  const C = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, -1, 0], [1, 0, -1], [0, 1, -1], [1, 1, 1]];
  for (let t = 0; t < 200; t++) {
    const a = pick(C).map((x) => x * pick([1, -1, 2])), b = pick(C).map((x) => x * pick([1, -1, 2])), dot = sum(a.map((x, i) => x * b[i])), na = sum(a.map((x) => x * x)), nb = sum(b.map((x) => x * x));
    const c2 = (dot * dot) / (na * nb), ang = c2 === 0 ? 90 : Math.abs(c2 - 0.25) < 1e-9 ? 60 : Math.abs(c2 - 0.5) < 1e-9 ? 45 : Math.abs(c2 - 0.75) < 1e-9 ? 30 : null;
    if (ang === null || (lv === 3 && ang === 90 && Math.random() < 0.7)) continue;
    const ex = `\\frac{|${a.map((x, i) => `${p(x)} \\cdot ${p(b[i])}`).join(' + ')}|}{${rad(na)} \\cdot ${rad(nb)}}`;
    const cv = { 90: '0', 60: '\\frac{1}{2}', 45: '\\frac{\\sqrt{2}}{2}', 30: '\\frac{\\sqrt{3}}{2}' }[ang];
    if (lv === 1) {
      const d1 = ri(-5, 5), d2 = ri(-5, 5);
      return mc(`Trong không gian $Oxyz$, góc giữa hai mặt phẳng $(P): ${eqPlane(...a, d1)}$ và $(Q): ${eqPlane(...b, d2)}$ bằng`, ang, [30, 45, 60, 90].filter((x) => x !== ang),
        `$\\cos((P), (Q)) = \\frac{|\\vec{n_1} \\cdot \\vec{n_2}|}{|\\vec{n_1}| \\cdot |\\vec{n_2}|} = ${ex} = ${cv}$ nên góc bằng $${deg(ang)}$.`, null, D);
    }
    if (lv === 2) {
      const P = [ri(-3, 3), ri(-3, 3), ri(-3, 3)], Q = [ri(-3, 3), ri(-3, 3), ri(-3, 3)];
      return mc(`Trong không gian $Oxyz$, góc giữa hai đường thẳng $d_1: ${param(P, a)}$ và $d_2: ${param(Q, b).replace(/t/g, "t'")}$ bằng`, ang, [30, 45, 60, 90].filter((x) => x !== ang),
        `$\\cos(d_1, d_2) = \\frac{|\\vec{u_1} \\cdot \\vec{u_2}|}{|\\vec{u_1}| \\cdot |\\vec{u_2}|} = ${ex} = ${cv}$ nên góc bằng $${deg(ang)}$.`, null, D);
    }
    const P = [ri(-3, 3), ri(-3, 3), ri(-3, 3)], ang2 = 90 - ang, d = ri(-5, 5);
    return mc(`Trong không gian $Oxyz$, góc giữa đường thẳng $d: ${param(P, a)}$ và mặt phẳng $(P): ${eqPlane(...b, d)}$ bằng`, ang2, [30, 45, 60, 90, 0].filter((x) => x !== ang2).slice(0, 3).concat(ang2 !== ang ? [ang] : []),
      `$\\sin(d, (P)) = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| \\cdot |\\vec{n}|} = ${ex} = ${cv}$ nên góc bằng $${deg(ang2)}$ (chú ý dùng sin, không phải cos).`, null, D);
  }
  throw new Error('lại');
}

// Bài 17. Phương trình mặt cầu
function matcau(lv) {
  const a = ri(-5, 5), b = ri(-5, 5), c = ri(-5, 5), STD = (A, B, C, R2) => `${sq2('x', A)} + ${sq2('y', B)} + ${sq2('z', C)} = ${R2}`;
  if (lv === 1) {
    const R2 = ri(1, 40);
    return mc(`Trong không gian $Oxyz$, mặt cầu $(S): ${STD(a, b, c, R2)}$ có tâm $I$ và bán kính $R$ là`, `I${pt3(a, b, c)}, R = ${rad(R2)}`, [`I${pt3(-a, -b, -c)}, R = ${rad(R2)}`, `I${pt3(a, b, c)}, R = ${R2}`, `I${pt3(-a, -b, -c)}, R = ${R2}`],
      `Mặt cầu $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$ có tâm $I(a; b; c)$, bán kính $R$: $I${pt3(a, b, c)}$, $R = ${rad(R2)}$.`);
  }
  if (lv === 2) {
    const R2 = ri(1, 30), d = a * a + b * b + c * c - R2;
    if (!a && !b && !c) throw new Error('lại');
    return mc(`Trong không gian $Oxyz$, bán kính của mặt cầu $(S): ${terms([[1, 'x^2'], [1, 'y^2'], [1, 'z^2'], [-2 * a, 'x'], [-2 * b, 'y'], [-2 * c, 'z'], [d, '']])} = 0$ là`, `R = ${rad(R2)}`,
      [`R = ${R2}`, `R = ${rad(4 * (a * a + b * b + c * c) - d)}`, a * a + b * b + c * c + d > 0 && a * a + b * b + c * c + d !== R2 ? `R = ${rad(a * a + b * b + c * c + d)}` : `R = ${rad(R2 + 2)}`],
      `Tâm $I${pt3(a, b, c)}$, $d = ${d}$. $R = \\sqrt{a^2 + b^2 + c^2 - d} = \\sqrt{${a * a} + ${b * b} + ${c * c} - ${p(d)}} = ${rad(R2)}$.`);
  }
  if (Math.random() < 0.5) {
    const A = [a + ri(-3, 3), b + ri(-3, 3), c + ri(-3, 3)], R2 = sum(A.map((x, i) => (x - [a, b, c][i]) ** 2));
    if (!R2) throw new Error('lại');
    return mc(`Trong không gian $Oxyz$, mặt cầu tâm $I${pt3(a, b, c)}$ và đi qua điểm $A${pt3(...A)}$ có phương trình là`, `$${STD(a, b, c, R2)}$`, [`$${STD(-a, -b, -c, R2)}$`, `$${STD(a, b, c, rad(R2))}$`, `$${STD(...A, R2)}$`].filter((x, i) => i !== 1 || rad(R2) !== String(R2)).concat([`$${STD(a, b, c, R2 + 1)}$`]),
      `$R^2 = IA^2 = ${A.map((x, i) => `${p(x - [a, b, c][i])}^2`).join(' + ')} = ${R2}$. Phương trình: $${STD(a, b, c, R2)}$.`, null, txt);
  }
  const [a0, b0, c0, L] = pick(NL), n = sgnv([a0, b0, c0]), dist = ri(1, 3), d = -(n[0] * a + n[1] * b + n[2] * c) + pick([1, -1]) * dist * L;
  return mc(`Trong không gian $Oxyz$, mặt cầu tâm $I${pt3(a, b, c)}$ tiếp xúc với mặt phẳng $(P): ${eqPlane(...n, d)}$ có bán kính bằng`, dist, [dist * L, dist * L * L, dist + 1, L],
    `Mặt cầu tiếp xúc với $(P)$ nên $R = d(I, (P)) = \\frac{|${n[0]} \\cdot ${p(a)} + ${p(n[1])} \\cdot ${p(b)} + ${p(n[2])} \\cdot ${p(c)} + ${p(d)}|}{\\sqrt{${n[0] ** 2} + ${n[1] ** 2} + ${n[2] ** 2}}} = \\frac{${dist * L}}{${L}} = ${dist}$.`);
}

/* ===================== CHƯƠNG VI. XÁC SUẤT CÓ ĐIỀU KIỆN ===================== */
// Bài 18. Xác suất có điều kiện
function xsdk(lv) {
  if (lv === 1) {
    const b = ri(3, 8) / 10, ab = ri(1, b * 10 - 1) / 10;
    return mc(`Cho hai biến cố $A$, $B$ với $P(B) = ${P1(b)}$ và $P(AB) = ${P1(ab)}$. Tính $P(A \\mid B)$.`, fr(ab * 10, b * 10), [fr(b * 10, ab * 10), P1(ab * b), fr(ab * 10, 10), fr(b * 10 - ab * 10, b * 10)],
      `$P(A \\mid B) = \\frac{P(AB)}{P(B)} = \\frac{${P1(ab)}}{${P1(b)}} = ${fr(ab * 10, b * 10)}$.`);
  }
  if (lv === 2) {
    const nam = ri(15, 25), nu = ri(15, 25), a = ri(5, nam - 3), c = ri(3, nu - 3), N = nam + nu, byNam = Math.random() < 0.5;
    const fig = { kind: 'table', data: { rows: [['', 'Thích bóng đá', 'Không thích', 'Tổng'], ['Nam', String(a), String(nam - a), String(nam)], ['Nữ', String(c), String(nu - c), String(nu)]] } };
    if (byNam) return mc('Kết quả khảo sát một lớp được cho trong bảng. Chọn ngẫu nhiên một học sinh. Biết học sinh được chọn là nam, xác suất để em đó thích bóng đá là', fr(a, nam), [fr(a, N), fr(a, a + c), fr(nam, N), fr(nam - a, nam)],
      `Gọi $A$: "thích bóng đá", $B$: "là nam". $P(A \\mid B) = \\frac{n(AB)}{n(B)} = \\frac{${a}}{${nam}} = ${fr(a, nam)}$.`, fig);
    return mc('Kết quả khảo sát một lớp được cho trong bảng. Chọn ngẫu nhiên một học sinh. Biết học sinh được chọn thích bóng đá, xác suất để em đó là nữ là', fr(c, a + c), [fr(c, nu), fr(c, N), fr(a, a + c), fr(nu, N)],
      `Có $${a + c}$ em thích bóng đá, trong đó $${c}$ em nữ. $P(\\text{nữ} \\mid \\text{thích bóng đá}) = \\frac{${c}}{${a + c}} = ${fr(c, a + c)}$.`, fig);
  }
  const r = ri(3, 7), b = ri(3, 7), N = r + b;
  if (Math.random() < 0.5) return mc(`Một hộp có ${r} viên bi đỏ và ${b} viên bi xanh. Lấy lần lượt 2 viên bi, không hoàn lại. Biết viên thứ nhất màu đỏ, xác suất để viên thứ hai cũng màu đỏ là`, fr(r - 1, N - 1),
    [fr(r, N), fr(r - 1, N), fr(r * (r - 1), N * (N - 1)), fr(b, N - 1)], `Sau khi lấy 1 viên đỏ, hộp còn $${N - 1}$ viên, trong đó $${r - 1}$ viên đỏ. $P = \\frac{${r - 1}}{${N - 1}} = ${fr(r - 1, N - 1)}$.`);
  return mc(`Một hộp có ${r} viên bi đỏ và ${b} viên bi xanh. Lấy lần lượt 2 viên bi, không hoàn lại. Xác suất để cả hai viên đều màu đỏ là`, fr(r * (r - 1), N * (N - 1)),
    [fr(r * r, N * N), fr(r - 1, N - 1), fr(r * (r - 1), N * N), fr(2 * r, N * (N - 1))],
    `Công thức nhân: $P(A_1A_2) = P(A_1) \\cdot P(A_2 \\mid A_1) = \\frac{${r}}{${N}} \\cdot \\frac{${r - 1}}{${N - 1}} = ${fr(r * (r - 1), N * (N - 1))}$.`);
}

// Bài 19. Công thức xác suất toàn phần và công thức Bayes
function bayes(lv) {
  const pA = ri(3, 7) / 10, d1 = ri(1, 5) / 100, d2 = ri(1, 5) / 100, tot = pA * d1 + (1 - pA) * d2;
  const intro = `Một nhà máy có hai phân xưởng: phân xưởng I sản xuất $${Math.round(pA * 100)}\\%$ sản phẩm với tỉ lệ phế phẩm $${Math.round(d1 * 100)}\\%$; phân xưởng II sản xuất phần còn lại với tỉ lệ phế phẩm $${Math.round(d2 * 100)}\\%$. Lấy ngẫu nhiên một sản phẩm của nhà máy.`;
  if (lv === 1) return mc(`${intro} Xác suất để sản phẩm đó là phế phẩm là`, P1(tot), [P1(d1 + d2), P1((d1 + d2) / 2) === P1(tot) ? P1(tot + 0.01) : P1((d1 + d2) / 2), P1(pA * d1), P1(1 - tot)],
    `Công thức xác suất toàn phần: $P(F) = P(I) \\cdot P(F \\mid I) + P(II) \\cdot P(F \\mid II) = ${P1(pA)} \\cdot ${P1(d1)} + ${P1(1 - pA)} \\cdot ${P1(d2)} = ${P1(tot)}$.`);
  if (lv === 2) {
    const num = Math.round(pA * d1 * 10000), den = Math.round(tot * 10000);
    return mc(`${intro} Biết sản phẩm lấy ra là phế phẩm, xác suất để nó do phân xưởng I sản xuất là`, fr(num, den), [fr(den - num, den), fr(num, 10000), P1(pA), fr(Math.round(d1 * 100), Math.round((d1 + d2) * 100))],
      `Công thức Bayes: $P(I \\mid F) = \\frac{P(I) \\cdot P(F \\mid I)}{P(F)} = \\frac{${P1(pA * d1)}}{${P1(tot)}} = ${fr(num, den)}$.`);
  }
  const prev = pick([1, 2, 5]), se = pick([90, 95, 98]), fp = pick([5, 10]);
  const num = prev * se, den = prev * se + (100 - prev) * fp;
  return mc(`Một bệnh có tỉ lệ mắc trong cộng đồng là $${prev}\\%$. Một xét nghiệm cho kết quả dương tính với $${se}\\%$ người mắc bệnh và với $${fp}\\%$ người không mắc bệnh. Một người có kết quả dương tính. Xác suất để người đó thực sự mắc bệnh là`, fr(num, den),
    [fr(se, 100), fr(prev * se, 10000), fr(den - num, den), fr(prev, 100)],
    `$P(B \\mid +) = \\frac{P(B)P(+ \\mid B)}{P(B)P(+ \\mid B) + P(\\overline{B})P(+ \\mid \\overline{B})} = \\frac{${P1(prev / 100)} \\cdot ${P1(se / 100)}}{${P1(prev / 100)} \\cdot ${P1(se / 100)} + ${P1(1 - prev / 100)} \\cdot ${P1(fp / 100)}} = ${fr(num, den)}$. Dù xét nghiệm khá chính xác, xác suất này vẫn không cao vì bệnh hiếm.`);
}

/* ---------------- danh mục Toán 12 theo mục lục SGK ---------------- */
export const CHAPTERS12 = { I: 'Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số', II: 'Vectơ và hệ trục toạ độ trong không gian', III: 'Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm',
  IV: 'Nguyên hàm và tích phân', V: 'Phương pháp toạ độ trong không gian', VI: 'Xác suất có điều kiện' };
export const SKILLS12 = [
  { code: '12-DONDIEU', ch: 'I', bai: 'Bài 1', icon: '↗️', name: 'Tính đơn điệu của hàm số', gen: dondieu },
  { code: '12-CUCTRI', ch: 'I', bai: 'Bài 1', icon: '⛰️', name: 'Cực trị của hàm số', gen: cuctri },
  { code: '12-GTLNNN', ch: 'I', bai: 'Bài 2', icon: '🏔️', name: 'Giá trị lớn nhất, nhỏ nhất của hàm số', gen: gtlnnn },
  { code: '12-TIEMCAN', ch: 'I', bai: 'Bài 3', icon: '🚧', name: 'Đường tiệm cận của đồ thị hàm số', gen: tiemcan },
  { code: '12-KHAOSAT', ch: 'I', bai: 'Bài 4', icon: '📈', name: 'Khảo sát và vẽ đồ thị hàm số', gen: khaosat },
  { code: '12-UDDH', ch: 'I', bai: 'Bài 5', icon: '📦', name: 'Ứng dụng đạo hàm vào bài toán thực tiễn', gen: uddh },
  { code: '12-VTKG', ch: 'II', bai: 'Bài 6', icon: '🧊', name: 'Vectơ trong không gian', gen: vtkg },
  { code: '12-TOADOKG', ch: 'II', bai: 'Bài 7', icon: '📍', name: 'Hệ trục toạ độ trong không gian', gen: toadokg },
  { code: '12-PTVECTO', ch: 'II', bai: 'Bài 8', icon: '🧭', name: 'Biểu thức toạ độ của các phép toán vectơ', gen: ptvecto },
  { code: '12-KHOANGTU', ch: 'III', bai: 'Bài 9', icon: '📦', name: 'Khoảng biến thiên và khoảng tứ phân vị', gen: khoangtu },
  { code: '12-PHUONGSAI', ch: 'III', bai: 'Bài 10', icon: '📐', name: 'Phương sai và độ lệch chuẩn', gen: phuongsai },
  { code: '12-NGUYENHAM', ch: 'IV', bai: 'Bài 11', icon: '∫', name: 'Nguyên hàm', gen: nguyenham },
  { code: '12-TICHPHAN', ch: 'IV', bai: 'Bài 12', icon: '🧮', name: 'Tích phân', gen: tichphan },
  { code: '12-UDTP', ch: 'IV', bai: 'Bài 13', icon: '🏺', name: 'Ứng dụng hình học của tích phân', gen: udtp },
  { code: '12-PTMP', ch: 'V', bai: 'Bài 14', icon: '🟦', name: 'Phương trình mặt phẳng', gen: ptmp },
  { code: '12-PTDTKG', ch: 'V', bai: 'Bài 15', icon: '📏', name: 'Phương trình đường thẳng trong không gian', gen: ptdtkg },
  { code: '12-GOCKG', ch: 'V', bai: 'Bài 16', icon: '📐', name: 'Công thức tính góc trong không gian', gen: gockg },
  { code: '12-MATCAU', ch: 'V', bai: 'Bài 17', icon: '🌐', name: 'Phương trình mặt cầu', gen: matcau },
  { code: '12-XSDK', ch: 'VI', bai: 'Bài 18', icon: '🎯', name: 'Xác suất có điều kiện', gen: xsdk },
  { code: '12-BAYES', ch: 'VI', bai: 'Bài 19', icon: '🧪', name: 'Xác suất toàn phần và công thức Bayes', gen: bayes },
].map((s) => ({ ...s, grade: 12 }));
