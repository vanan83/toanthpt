// g10.js — các dạng bài Toán 10 (SGK Kết nối tri thức với cuộc sống), mỗi dạng 3 mức: 1 dễ → 3 khó.
import { ri, pick, nz, gcd, shuffle, fr, p, deg, terms, poly, pt, mc, txt, cf, range, sum, rad, frad, sh, eqLine, vc, iv, INF, NINF, nCk, nAk, fact, prim, sqf } from './core.js';

const D = (v) => `$${deg(v)}$`;
const th = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); // 1234567 → 1 234 567
const neg = (s) => (s === '0' ? null : s.startsWith('-') ? s.slice(1) : '-' + s);
const sq2 = (v, a) => (a === 0 ? `${v}^2` : `${sh(v, a)}^2`); // (x - a)^2

/* ===================== CHƯƠNG I. MỆNH ĐỀ VÀ TẬP HỢP ===================== */
// Bài 1. Mệnh đề
function menhde(lv) {
  if (lv === 1) {
    const a = ri(2, 30), b = ri(2, 9);
    const t = pick([`$${a * b}$ chia hết cho $${b}$.`, 'Hà Nội là thủ đô của Việt Nam.', `$${2 * a + 1}$ là số lẻ.`, `$${a} + ${b} = ${a + b + 1}$.`, '$\\sqrt{2}$ là số vô tỉ.']);
    const fs = shuffle(['Hôm nay trời đẹp quá!', 'Bạn đã làm bài tập chưa?', '$x + 1 > 3$.', 'Hãy đóng cửa lại!', 'Mấy giờ rồi?', `$${b}x - 1 = 0$.`]).slice(0, 3);
    return mc('Câu nào sau đây là một mệnh đề?', t, fs,
      'Mệnh đề là câu khẳng định có tính đúng hoặc sai xác định (kể cả khẳng định sai như "$2 + 3 = 6$"). Câu cảm thán, câu hỏi, câu mệnh lệnh và câu chứa biến chưa biết đúng sai (mệnh đề chứa biến) không phải là mệnh đề.', null, txt);
  }
  if (lv === 2) {
    const NEG = { '>': '\\le', '<': '\\ge', '\\ge': '<', '\\le': '>', '=': '\\ne', '\\ne': '=' };
    const BAD = { '>': '<', '<': '>', '\\ge': '\\le', '\\le': '\\ge', '=': '>', '\\ne': '<' }; // phủ định sai hay gặp
    const k = ri(1, 9), S = pick(['R', 'N', 'Z']), ex = pick([`x^2 + ${k}`, `x^2 - ${k}x`, `${k}x + 1`, `x^2 + x + ${k}`, `2x - ${k}`]);
    const r = pick(Object.keys(NEG)), all = Math.random() < 0.5, Qs = all ? '\\forall' : '\\exists', Qn = all ? '\\exists' : '\\forall';
    const st = (q, rel) => `$${q} x \\in \\${S}, ${ex} ${rel} 0$`;
    return mc(`Phủ định của mệnh đề "${st(Qs, r)}" là`, st(Qn, NEG[r]), [st(Qs, NEG[r]), st(Qn, BAD[r]), st(Qn, r)],
      `Phủ định của "$\\forall x \\in X, P(x)$" là "$\\exists x \\in X, \\overline{P(x)}$" (và ngược lại): đổi lượng từ và phủ định tính chất. Phủ định của "$${r}$" là "$${NEG[r]}$".`, null, txt);
  }
  const k = ri(1, 9), a = ri(2, 9), b = ri(2, 9), ns = pick([2, 3, 5, 6, 7, 8, 10]);
  const T = [[`$\\forall x \\in \\R, x^2 + ${k} > 0$`, `Đúng vì $x^2 \\ge 0$ nên $x^2 + ${k} \\ge ${k} > 0$.`],
    [`$\\exists x \\in \\Z, ${a}x = ${a * b}$`, `Đúng: $x = ${b}$.`], [`$\\exists x \\in \\R, x^2 = ${ns}$`, `Đúng: $x = \\sqrt{${ns}}$.`],
    ['$\\forall n \\in \\N, n(n + 1)$ chia hết cho $2$', 'Đúng vì $n(n + 1)$ là tích hai số tự nhiên liên tiếp.'],
    ['$\\forall x \\in \\R, x^2 - 2x + 1 \\ge 0$', 'Đúng vì $x^2 - 2x + 1 = (x - 1)^2 \\ge 0$.']];
  const F = [`$\\forall x \\in \\R, x^2 > 0$`, `$\\exists x \\in \\N, x^2 = ${ns}$`, '$\\exists x \\in \\Q, x^2 = 2$', '$\\forall x \\in \\R, x > -x$',
    '$\\forall n \\in \\N, n^2 + 1$ chia hết cho $2$', `$\\exists x \\in \\R, x^2 + ${k} = 0$`];
  const [t, why] = pick(T);
  return mc('Mệnh đề nào sau đây đúng?', t, shuffle(F.slice()).slice(0, 3),
    `${why} Các mệnh đề sai thường gặp: "$x^2 > 0$" sai khi $x = 0$; $${ns}$ không phải số chính phương nên không có số tự nhiên nào bình phương bằng $${ns}$; $\\sqrt{2}$ là số vô tỉ; "$x > -x$" sai khi $x \\le 0$; $n = 0$ thì $n^2 + 1 = 1$ không chia hết cho $2$.`, null, txt);
}

// Bài 2. Tập hợp và các phép toán trên tập hợp
function taphop(lv) {
  if (lv === 1) {
    const a = ri(-5, 2), b = ri(a + 3, a + 8), kind = ri(0, 2), L = kind === 0 ? '\\le' : '<', R = kind === 2 ? '<' : '\\le';
    const list = range(a + (kind >= 1 ? 1 : 0), b - (kind === 2 ? 1 : 0)), n = list.length;
    return mc(`Tập hợp $A = \\{x \\in \\Z \\mid ${a} ${L} x ${R} ${b}\\}$ có bao nhiêu phần tử?`, n, [b - a + 1, b - a, n + 1, n - 1],
      `$A = \\{${list.join('; ')}\\}$ nên $A$ có $${n}$ phần tử.`);
  }
  if (lv === 2) {
    const a = ri(-6, 0), c = ri(a + 1, a + 4), bb = ri(c + 1, c + 4), d = ri(bb + 1, bb + 4);
    const lA = pick(['[', '(']), rA = pick([']', ')']), lB = pick(['[', '(']), rB = pick([']', ')']);
    const A = iv(a, bb, lA, rA), B = iv(c, d, lB, rB);
    const cap = iv(c, bb, lB, rA), cup = iv(a, d, lA, rB), AmB = iv(a, c, lA, lB === '(' ? ']' : ')'), BmA = iv(bb, d, rA === ')' ? '[' : '(', rB);
    const ops = [['A \\cap B', cap], ['A \\cup B', cup], ['A \\setminus B', AmB], ['B \\setminus A', BmA]], [o, ans] = pick(ops);
    return mc(`Cho hai tập hợp $A = ${A}$ và $B = ${B}$. Tập hợp $${o}$ là`, ans, ops.map((x) => x[1]).filter((x) => x !== ans).concat([iv(c, bb), iv(a, c)]),
      `Biểu diễn hai tập trên trục số: $A \\cap B = ${cap}$; $A \\cup B = ${cup}$; $A \\setminus B = ${AmB}$; $B \\setminus A = ${BmA}$. Chú ý đầu mút nào thuộc tập thì dùng ngoặc vuông.`);
  }
  if (Math.random() < 0.5) {
    const n = ri(2, 6), A = 'abcdef'.slice(0, n).split('');
    return mc(`Tập hợp $A = \\{${A.join('; ')}\\}$ có bao nhiêu tập hợp con?`, 2 ** n, [2 * n, 2 ** n - 1, n * n, 2 ** (n - 1)],
      `Tập hợp có $n$ phần tử thì có $2^n$ tập con. Ở đây $n = ${n}$ nên có $2^{${n}} = ${2 ** n}$ tập con (kể cả $\\varnothing$ và chính $A$).`);
  }
  let N, both, t, v, none;
  do { N = ri(35, 45); both = ri(3, 8); t = ri(both + 5, 22); v = ri(both + 5, 22); none = N - (t + v - both); } while (none < 2);
  return mc(`Lớp 10A có ${N} học sinh, trong đó ${t} em thích môn Toán, ${v} em thích môn Văn và ${both} em thích cả hai môn. Hỏi có bao nhiêu em không thích môn nào trong hai môn này?`,
    none, [N - t - v, N - (t + v + both), t + v - both, none + both].filter((x) => x > 0),
    `Gọi $T$, $V$ là tập các em thích Toán, thích Văn. Số em thích ít nhất một môn: $|T \\cup V| = ${t} + ${v} - ${both} = ${t + v - both}$. Số em không thích môn nào: $${N} - ${t + v - both} = ${none}$.`, null, (x) => `${x} em`);
}

/* ============ CHƯƠNG II. BẤT PHƯƠNG TRÌNH VÀ HỆ BẤT PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN ============ */
const RELS = ['<', '>', '\\le', '\\ge'];
const holds = (v, rel, c) => (rel === '<' ? v < c : rel === '>' ? v > c : rel === '\\le' ? v <= c : v >= c);
// Bài 3. Bất phương trình bậc nhất hai ẩn
function bpt2an(lv) {
  const a = nz(-5, 5), b = nz(-5, 5), c = ri(-9, 9);
  if (lv === 1) {
    const rel = pick(RELS);
    return mc('Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?', `$${terms([[a, 'x'], [b, 'y']])} ${rel} ${c}$`,
      shuffle([`$${terms([[a, 'x^2'], [b, 'y']])} < ${c}$`, `$${terms([[a, 'xy'], [b, 'y']])} \\ge ${c}$`, `$${terms([[a, 'x'], [b, 'y^3']])} > ${c}$`,
        `$\\frac{${Math.abs(a)}}{x} + y \\le ${c}$`, `$${terms([[a, 'x'], [b, 'y']])} = ${c}$`]).slice(0, 3),
      'Bất phương trình bậc nhất hai ẩn có dạng $ax + by < c$ (hoặc $>$, $\\le$, $\\ge$), trong đó $a$, $b$ không đồng thời bằng $0$. Các phương án còn lại chứa $x^2$, $xy$, $y^3$, $\\frac{1}{x}$ hoặc là phương trình.', null, txt);
  }
  if (lv === 2) {
    const rel = pick(RELS), cand = [];
    for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) cand.push([x, y]);
    shuffle(cand);
    const good = cand.filter(([x, y]) => holds(a * x + b * y, rel, c)), bad = cand.filter(([x, y]) => !holds(a * x + b * y, rel, c));
    if (!good.length || bad.length < 3) throw new Error('lại');
    const [x, y] = good[0];
    return mc(`Cặp số nào sau đây là một nghiệm của bất phương trình $${terms([[a, 'x'], [b, 'y']])} ${rel} ${c}$?`, pt(x, y), bad.slice(0, 3).map(([u, w]) => pt(u, w)),
      `Thay $x = ${x}$, $y = ${y}$: $${a} \\cdot ${p(x)} + ${p(b)} \\cdot ${p(y)} = ${a * x + b * y} ${rel} ${c}$ là khẳng định đúng. Thay các cặp số khác đều được khẳng định sai.`);
  }
  const P = nz(-4, 4), Q = nz(-4, 4); // đường thẳng cắt Ox tại (P; 0), Oy tại (0; Q): Qx + Py = PQ
  let A = Q, B = P, C = P * Q; if (A < 0) { A = -A; B = -B; C = -C; }
  const g = gcd(gcd(A, B), C); A /= g; B /= g; C /= g;
  const inO = Math.random() < 0.5, strict = Math.random() < 0.5, le = inO === C > 0; // miền chứa O ⇔ 0 rel C đúng
  const rel = le ? (strict ? '<' : '\\le') : (strict ? '>' : '\\ge'), flip = { '<': '>', '>': '<', '\\le': '\\ge', '\\ge': '\\le' }, soft = { '<': '\\le', '\\le': '<', '>': '\\ge', '\\ge': '>' };
  const E = (aa, bb2, r) => `$${terms([[aa, 'x'], [bb2, 'y']])} ${r} ${C}$`;
  const fig = { kind: 'coord', data: { x: [-5, 5], y: [-5, 5], curves: [{ poly: [-A / B, C / B], dash: strict }], halves: [le ? [A, B, C] : [-A, -B, -C]],
    pts: [{ x: P, y: 0, l: pt(P, 0) }, { x: 0, y: Q, l: pt(0, Q) }] } };
  return mc('Miền được tô màu trong hình (kể cả bờ nếu bờ vẽ nét liền, không kể bờ nếu vẽ nét đứt) là miền nghiệm của bất phương trình nào?', E(A, B, rel),
    [E(A, B, flip[rel]), E(A, B, soft[rel]), E(B, A, rel), E(A, -B, rel)],
    `Bờ là đường thẳng đi qua $${pt(P, 0)}$ và $${pt(0, Q)}$: $${terms([[A, 'x'], [B, 'y']])} = ${C}$. Điểm $O(0; 0)$ ${inO ? '' : 'không '}thuộc miền tô màu; thay vào được $0 ${rel} ${C}$ ${inO ? 'đúng' : 'sai'}. Bờ vẽ nét ${strict ? 'đứt nên dấu bất phương trình là dấu nghiêm ngặt' : 'liền nên có dấu bằng'}.`, fig, txt);
}

// Bài 4. Hệ bất phương trình bậc nhất hai ẩn — giá trị lớn nhất, nhỏ nhất của F = ax + by
function hebpt(lv) {
  if (lv === 1) {
    const a = ri(1, 3), b = ri(1, 3), c = ri(6, 12), cand = [];
    for (let x = -1; x <= 5; x++) for (let y = -1; y <= 5; y++) cand.push([x, y]);
    shuffle(cand);
    const ok = ([x, y]) => x >= 0 && y >= 0 && a * x + b * y <= c, good = cand.filter(ok), bad = cand.filter((q) => !ok(q));
    const [x, y] = good[0];
    return mc(`Điểm nào sau đây thuộc miền nghiệm của hệ $\\sysc{x \\ge 0}{y \\ge 0}{${terms([[a, 'x'], [b, 'y']])} \\le ${c}}$?`, pt(x, y), bad.slice(0, 3).map(([u, w]) => pt(u, w)),
      `Thay $${pt(x, y)}$: $${x} \\ge 0$, $${y} \\ge 0$ và $${a} \\cdot ${x} + ${b} \\cdot ${y} = ${a * x + b * y} \\le ${c}$ đều đúng. Mỗi điểm còn lại vi phạm ít nhất một bất phương trình.`);
  }
  if (lv === 2) {
    let pp, s, q, r; do { pp = ri(3, 6); s = ri(3, 6); q = ri(1, pp); r = ri(1, s); } while (q / pp + r / s <= 1.15 || (q === pp && r === s));
    const V = [['O', 0, 0], ['A', pp, 0], ['B', q, r], ['C', 0, s]], a = nz(-3, 4), b = nz(-3, 4), big = Math.random() < 0.6;
    const val = V.map(([, x, y]) => a * x + b * y), best = big ? Math.max(...val) : Math.min(...val), k = val.indexOf(best);
    return mc(`Miền nghiệm của một hệ bất phương trình là tứ giác $OABC$ với $O(0; 0)$, $A${pt(pp, 0)}$, $B${pt(q, r)}$, $C${pt(0, s)}$ (hình vẽ). Giá trị ${big ? 'lớn' : 'nhỏ'} nhất của $F = ${terms([[a, 'x'], [b, 'y']])}$ trên miền này là`,
      best, val.filter((v) => v !== best).concat([big ? Math.min(...val) : Math.max(...val), best + a]),
      `Giá trị lớn nhất, nhỏ nhất của $F$ đạt tại các đỉnh: ${V.map(([n, x, y], i) => `$F(${n}) = ${val[i]}$`).join('; ')}. Vậy giá trị ${big ? 'lớn' : 'nhỏ'} nhất là $${best}$, đạt tại đỉnh $${V[k][0]}$.`,
      { kind: 'coord', data: { x: [-1, Math.max(pp, q) + 1], y: [-1, Math.max(s, r) + 1], polys: [V.map(([, x, y]) => [x, y])], pts: V.map(([n, x, y]) => ({ x, y, l: n })) } });
  }
  const pp = ri(1, 3), q = pick([2, 4]), s = pp + q, t = 2 * pp + q, a = ri(1, 5), b = ri(1, 5);
  const V = [[0, 0], [t / 2, 0], [pp, q], [0, s]], val = V.map(([x, y]) => a * x + b * y), best = Math.max(...val);
  return mc(`Cho $x$, $y$ thoả mãn $x \\ge 0$, $y \\ge 0$, $x + y \\le ${s}$, $2x + y \\le ${t}$. Giá trị lớn nhất của $F = ${terms([[a, 'x'], [b, 'y']])}$ là`,
    best, val.filter((v) => v !== best).concat([a * s + b * s, a * t / 2 + b * t]),
    `Miền nghiệm là tứ giác có các đỉnh ${V.map((v) => `$${pt(v[0], v[1])}$`).join(', ')} (đỉnh $${pt(pp, q)}$ là giao của $x + y = ${s}$ và $2x + y = ${t}$). Giá trị của $F$ tại các đỉnh: ${val.map((v) => `$${v}$`).join(', ')}. Lớn nhất là $${best}$.`,
    { kind: 'coord', data: { x: [-1, s + 1], y: [-1, t + 1], curves: [{ poly: [-1, s] }, { poly: [-2, t] }], halves: [[-1, 0, 0], [0, -1, 0], [1, 1, s], [2, 1, t]], pts: [{ x: pp, y: q, l: pt(pp, q) }] } });
}

/* ===================== CHƯƠNG III. HỆ THỨC LƯỢNG TRONG TAM GIÁC ===================== */
const ANG = [0, 30, 45, 60, 90, 120, 135, 150, 180];
const LG = {
  sin: ['0', '\\frac{1}{2}', '\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{3}}{2}', '1', '\\frac{\\sqrt{3}}{2}', '\\frac{\\sqrt{2}}{2}', '\\frac{1}{2}', '0'],
  cos: ['1', '\\frac{\\sqrt{3}}{2}', '\\frac{\\sqrt{2}}{2}', '\\frac{1}{2}', '0', '-\\frac{1}{2}', '-\\frac{\\sqrt{2}}{2}', '-\\frac{\\sqrt{3}}{2}', '-1'],
  tan: ['0', '\\frac{\\sqrt{3}}{3}', '1', '\\sqrt{3}', null, '-\\sqrt{3}', '-1', '-\\frac{\\sqrt{3}}{3}', '0'],
};
// Bài 5. Giá trị lượng giác của một góc từ 0° đến 180°
function gtlg(lv) {
  if (lv === 1) {
    const i = pick([1, 2, 3, 5, 6, 7]), fn = pick(['sin', 'cos', 'tan']), ans = LG[fn][i];
    const exp = i > 4 ? `Góc $${deg(ANG[i])}$ bù với góc $${deg(180 - ANG[i])}$: $\\sin(180^\\circ - \\alpha) = \\sin \\alpha$, $\\cos(180^\\circ - \\alpha) = -\\cos \\alpha$, $\\tan(180^\\circ - \\alpha) = -\\tan \\alpha$. Do đó $\\${fn} ${deg(ANG[i])} = ${ans}$.`
      : `Theo bảng giá trị lượng giác của các góc đặc biệt: $\\${fn} ${deg(ANG[i])} = ${ans}$.`;
    return mc(`Giá trị của $\\${fn} ${deg(ANG[i])}$ bằng`, ans, [neg(ans), LG.sin[i], LG.cos[i], LG.tan[i], LG[fn][8 - i] === ans ? null : LG[fn][8 - i]], exp);
  }
  if (lv === 2) {
    const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), k = ri(0, 2);
    if (k === 0) return mc(`Cho góc $\\alpha$ thoả mãn $90^\\circ < \\alpha < 180^\\circ$ và $\\sin \\alpha = ${fr(a, c)}$. Tính $\\cos \\alpha$.`, fr(-b, c), [fr(b, c), fr(-a, c), fr(-a, b), fr(b, a)],
      `$\\cos^2 \\alpha = 1 - \\sin^2 \\alpha = 1 - ${fr(a * a, c * c)} = ${fr(b * b, c * c)}$. Vì $\\alpha$ là góc tù nên $\\cos \\alpha < 0$, do đó $\\cos \\alpha = ${fr(-b, c)}$.`);
    if (k === 1) return mc(`Cho góc $\\alpha$ thoả mãn $\\cos \\alpha = ${fr(-b, c)}$ với $0^\\circ < \\alpha < 180^\\circ$. Tính $\\sin \\alpha$.`, fr(a, c), [fr(-a, c), fr(b, c), fr(-a, b), fr(a, b)],
      `$\\sin^2 \\alpha = 1 - \\cos^2 \\alpha = ${fr(a * a, c * c)}$; với $0^\\circ < \\alpha < 180^\\circ$ thì $\\sin \\alpha > 0$ nên $\\sin \\alpha = ${fr(a, c)}$.`);
    return mc(`Cho góc tù $\\alpha$ có $\\sin \\alpha = ${fr(a, c)}$. Tính $\\tan \\alpha$.`, fr(-a, b), [fr(a, b), fr(-b, a), fr(b, a), fr(-a, c)],
      `$\\cos \\alpha = -\\sqrt{1 - ${fr(a * a, c * c)}} = ${fr(-b, c)}$ (góc tù). $\\tan \\alpha = \\frac{\\sin \\alpha}{\\cos \\alpha} = ${fr(-a, b)}$.`);
  }
  const RAT = [['\\sin 30^\\circ', 1, 2], ['\\sin 150^\\circ', 1, 2, 1], ['\\cos 60^\\circ', 1, 2], ['\\cos 120^\\circ', -1, 2, 1], ['\\sin 90^\\circ', 1, 1],
    ['\\cos 180^\\circ', -1, 1, 1], ['\\cos 0^\\circ', 1, 1], ['\\tan 45^\\circ', 1, 1], ['\\tan 135^\\circ', -1, 1, 1]];
  const obt = RAT.filter((r) => r[3]), first = pick(obt), rest = shuffle(RAT.filter((r) => r !== first)).slice(0, 2), list = shuffle([first, ...rest]);
  let s = '', v = 0, w = 0, w2 = 0;
  list.forEach(([nm, n, d, o], i) => {
    const k = ri(1, 3), sg = i && Math.random() < 0.4 ? -1 : 1, kk = k === 1 ? '' : k;
    s += i ? ` ${sg < 0 ? '-' : '+'} ${kk}${nm}` : `${kk}${nm}`;
    v += (sg * k * n * 2) / d; w += (sg * k * (o ? -n : n) * 2) / d; w2 += (sg * k * Math.abs(n) * 2) / d;
  });
  return mc(`Tính giá trị biểu thức $P = ${s}$.`, fr(v, 2), [fr(w, 2), fr(w2, 2), fr(v + 1, 2), fr(-v, 2)],
    `Thay giá trị: ${list.map(([nm, n, d]) => `$${nm} = ${fr(n, d)}$`).join('; ')}. Do đó $P = ${fr(v, 2)}$. Chú ý góc tù có côsin và tang âm.`);
}

// Bài 6. Hệ thức lượng trong tam giác
function hethuc(lv) {
  if (lv === 1) {
    const b = ri(2, 9), c = ri(2, 9), A = pick([60, 120, 90]), cs = A === 60 ? 1 : A === 120 ? -1 : 0, a2 = b * b + c * c - cs * b * c;
    const r = (A * Math.PI) / 180;
    return mc(`Cho tam giác $ABC$ có $AB = ${c}$, $AC = ${b}$ và $\\hat{A} = ${deg(A)}$. Tính độ dài cạnh $BC$.`, rad(a2),
      [rad(b * b + c * c + cs * b * c), rad(b * b + c * c - 2 * cs * b * c), String(b + c), rad(b * b + c * c + (cs ? 0 : b * c))],
      `Định lí côsin: $BC^2 = AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos A = ${c * c} + ${b * b} - 2 \\cdot ${c} \\cdot ${b} \\cdot ${cs ? fr(cs, 2) : '0'} = ${a2}$. Vậy $BC = ${rad(a2)}$.`,
      { kind: 'geo', data: { P: { A: [0, 0], B: [c, 0], C: [b * Math.cos(r), b * Math.sin(r)] }, seg: ['AB', 'BC', 'CA'], ang: [['BAC', A + '°', A === 90]], len: [['AB', String(c)], ['AC', String(b)], ['BC', '?']] } });
  }
  if (lv === 2) {
    const a = ri(2, 12), A = pick([30, 45, 60, 90, 120, 135, 150]);
    const Rof = (x) => (x === 30 || x === 150 ? String(a) : x === 45 || x === 135 ? frad(a, 2, 2) : x === 60 || x === 120 ? frad(a, 3, 3) : fr(a, 2));
    const ans = Rof(A);
    return mc(`Cho tam giác $ABC$ có $BC = ${a}$ và $\\hat{A} = ${deg(A)}$. Bán kính $R$ của đường tròn ngoại tiếp tam giác $ABC$ là`, ans,
      [Rof(30), Rof(45), Rof(60), Rof(90), String(2 * a)].filter((x) => x !== ans),
      `Định lí sin: $\\frac{BC}{\\sin A} = 2R$ nên $R = \\frac{BC}{2\\sin A} = \\frac{${a}}{2 \\cdot ${LG.sin[ANG.indexOf(A)]}} = ${ans}$.`);
  }
  if (Math.random() < 0.5) {
    const b = ri(2, 10), c = ri(2, 10), A = pick([30, 45, 60, 120, 135, 150]), i = ANG.indexOf(A);
    const S = (x) => (x === 30 || x === 150 ? fr(b * c, 4) : x === 45 || x === 135 ? frad(b * c, 2, 4) : frad(b * c, 3, 4)), ans = S(A);
    return mc(`Cho tam giác $ABC$ có $AB = ${c}$, $AC = ${b}$, $\\hat{A} = ${deg(A)}$. Diện tích tam giác $ABC$ là`, ans, [S(30), S(45), S(60), fr(b * c, 2), String(b * c)].filter((x) => x !== ans),
      `$S = \\frac{1}{2} AB \\cdot AC \\cdot \\sin A = \\frac{1}{2} \\cdot ${c} \\cdot ${b} \\cdot ${LG.sin[i]} = ${ans}$.`);
  }
  const [a, b, c, S] = pick([[13, 14, 15, 84], [5, 5, 6, 12], [5, 5, 8, 12], [9, 10, 17, 36], [10, 13, 13, 60], [6, 25, 29, 60], [6, 8, 10, 24], [7, 15, 20, 42], [13, 20, 21, 126]]);
  const pp = (a + b + c) / 2;
  return mc(`Tam giác $ABC$ có ba cạnh $a = ${a}$, $b = ${b}$, $c = ${c}$. Diện tích tam giác $ABC$ là`, S, [2 * S, pp * 2, S / 2 === Math.round(S / 2) ? S / 2 : S + 6, Math.round((a * b) / 2)],
    `Nửa chu vi $p = \\frac{${a} + ${b} + ${c}}{2} = ${pp}$. Công thức Heron: $S = \\sqrt{p(p - a)(p - b)(p - c)} = \\sqrt{${pp} \\cdot ${pp - a} \\cdot ${pp - b} \\cdot ${pp - c}} = ${S}$.`);
}

/* ===================== CHƯƠNG IV. VECTƠ ===================== */
const PARA = { P: { A: [0, 0], B: [4, 0], C: [5.4, 2.6], D: [1.4, 2.6], O: [2.7, 1.3] }, seg: ['AB', 'BC', 'CD', 'DA', 'AC', 'BD'] };
const rev = (s) => s[1] + s[0];
// Bài 7. Các khái niệm mở đầu
function vecto(lv) {
  if (lv === 1) {
    const n = ri(3, 7);
    return mc(`Cho ${n} điểm phân biệt, không có ba điểm nào thẳng hàng. Có bao nhiêu vectơ khác $\\vec{0}$ có điểm đầu và điểm cuối là hai trong ${n} điểm đã cho?`, n * (n - 1),
      [(n * (n - 1)) / 2, n * n, 2 * n, n * (n + 1)], `Mỗi cặp điểm $(X, Y)$ có thứ tự cho một vectơ $\\vec{XY}$: chọn điểm đầu có $${n}$ cách, điểm cuối có $${n - 1}$ cách, được $${n} \\cdot ${n - 1} = ${n * (n - 1)}$ vectơ.`);
  }
  if (lv === 2) {
    const pairs = [['AB', 'DC'], ['AD', 'BC'], ['AO', 'OC'], ['BO', 'OD']];
    let [x, y] = pick(pairs); if (Math.random() < 0.5) [x, y] = [rev(x), rev(y)]; if (Math.random() < 0.5) [x, y] = [y, x];
    const others = ['AB', 'BC', 'CD', 'DA', 'AC', 'BD', 'AO', 'OB'].filter((s) => ![x, y, rev(x), rev(y)].includes(s));
    return mc(`Cho hình bình hành $ABCD$ tâm $O$. Vectơ nào sau đây bằng vectơ $${vc(x)}$?`, vc(y), [vc(rev(y)), vc(rev(x)), vc(pick(others))],
      `Hai vectơ bằng nhau khi cùng hướng và cùng độ dài. Trong hình bình hành tâm $O$: $\\vec{AB} = \\vec{DC}$, $\\vec{AD} = \\vec{BC}$, $\\vec{AO} = \\vec{OC}$, $\\vec{BO} = \\vec{OD}$. Vậy $${vc(x)} = ${vc(y)}$.`, { kind: 'geo', data: PARA });
  }
  const a = ri(2, 9), k = ri(0, 2);
  if (k === 0) return mc(`Cho hình vuông $ABCD$ cạnh $${a}$. Độ dài vectơ $\\vec{AC}$ bằng`, frad(a, 2), [String(a), frad(a, 2, 2), String(2 * a), frad(a, 3)], `$|\\vec{AC}| = AC = \\sqrt{AB^2 + BC^2} = ${a}\\sqrt{2}$.`);
  if (k === 1) return mc(`Cho tam giác đều $ABC$ cạnh $${a}$, $M$ là trung điểm của $BC$. Độ dài vectơ $\\vec{AM}$ bằng`, frad(a, 3, 2), [frad(a, 3), fr(a, 2), String(a), frad(a, 2, 2)],
    `$AM$ là đường cao của tam giác đều: $AM = \\sqrt{AB^2 - BM^2} = \\sqrt{${a * a} - ${fr(a * a, 4)}} = ${frad(a, 3, 2)}$.`);
  return mc(`Cho hình chữ nhật $ABCD$ có $AB = ${3 * a}$, $AD = ${4 * a}$. Độ dài vectơ $\\vec{BD}$ bằng`, 5 * a, [7 * a, a, 4 * a, 12 * a], `$|\\vec{BD}| = BD = \\sqrt{AB^2 + AD^2} = \\sqrt{${9 * a * a} + ${16 * a * a}} = ${5 * a}$.`);
}

// Bài 8. Tổng và hiệu của hai vectơ
function tonghieu(lv) {
  if (lv === 1) {
    const [X, Y, Z] = shuffle('ABCMNPIK'.split('')).slice(0, 3), k = ri(0, 2);
    if (k === 0) return mc(`Với ba điểm $${X}$, $${Y}$, $${Z}$ bất kì, $${vc(X + Y)} + ${vc(Y + Z)}$ bằng`, vc(X + Z), [vc(Z + X), vc(Y + X), vc(Z + Y)], `Quy tắc ba điểm: $${vc(X + Y)} + ${vc(Y + Z)} = ${vc(X + Z)}$.`);
    if (k === 1) return mc(`Với ba điểm $${X}$, $${Y}$, $${Z}$ bất kì, $${vc(X + Y)} - ${vc(X + Z)}$ bằng`, vc(Z + Y), [vc(Y + Z), vc(Z + X), vc(Y + X)], `Quy tắc hiệu: $${vc(X + Y)} - ${vc(X + Z)} = ${vc(Z + Y)}$ (hai vectơ cùng điểm đầu $${X}$: lấy "cuối trừ cuối").`);
    return mc(`Với ba điểm $${X}$, $${Y}$, $${Z}$ bất kì, $${vc(X + Y)} + ${vc(Z + X)}$ bằng`, vc(Z + Y), [vc(Y + Z), vc(X + Z), vc(Z + X)], `$${vc(X + Y)} + ${vc(Z + X)} = ${vc(Z + X)} + ${vc(X + Y)} = ${vc(Z + Y)}$ (quy tắc ba điểm).`);
  }
  if (lv === 2) {
    const L = [['\\vec{AB} + \\vec{AD}', 'AC'], ['\\vec{BA} + \\vec{BC}', 'BD'], ['\\vec{CB} + \\vec{CD}', 'CA'], ['\\vec{DA} + \\vec{DC}', 'DB'], ['\\vec{AB} - \\vec{AD}', 'DB'], ['\\vec{BC} - \\vec{BA}', 'AC'], ['\\vec{AB} + \\vec{BC} + \\vec{CD}', 'AD']];
    const [e, a] = pick(L), wr = ['AC', 'BD', 'CA', 'DB', 'AD', 'DA', 'BA'].filter((s) => s !== a);
    return mc(`Cho hình bình hành $ABCD$ tâm $O$. Khẳng định nào sau đây đúng?`, `$${e} = ${vc(a)}$`, shuffle(wr).slice(0, 3).map((s) => `$${e} = ${vc(s)}$`),
      `Quy tắc hình bình hành: $\\vec{AB} + \\vec{AD} = \\vec{AC}$ (tương tự tại các đỉnh khác); quy tắc ba điểm và quy tắc hiệu. Vậy $${e} = ${vc(a)}$.`, { kind: 'geo', data: PARA }, txt);
  }
  if (Math.random() < 0.5) {
    const [x, y, z] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), plus = Math.random() < 0.5;
    return mc(`Cho hình chữ nhật $ABCD$ có $AB = ${x}$, $AD = ${y}$. Tính $|\\vec{AB} ${plus ? '+' : '-'} \\vec{AD}|$.`, z, [x + y, Math.abs(y - x), z * 2, x * y],
      plus ? `$\\vec{AB} + \\vec{AD} = \\vec{AC}$ nên $|\\vec{AB} + \\vec{AD}| = AC = \\sqrt{${x * x} + ${y * y}} = ${z}$.` : `$\\vec{AB} - \\vec{AD} = \\vec{DB}$ nên $|\\vec{AB} - \\vec{AD}| = DB = \\sqrt{${x * x} + ${y * y}} = ${z}$.`);
  }
  const a = ri(2, 9), plus = Math.random() < 0.5;
  return mc(`Cho tam giác đều $ABC$ cạnh $${a}$. Tính $|\\vec{AB} ${plus ? '+' : '-'} \\vec{AC}|$.`, plus ? frad(a, 3) : String(a), plus ? [String(2 * a), frad(a, 3, 2), String(a)] : [String(2 * a), frad(a, 3), '0'],
    plus ? `Gọi $M$ là trung điểm $BC$: $\\vec{AB} + \\vec{AC} = 2\\vec{AM}$, mà $AM = ${frad(a, 3, 2)}$ nên $|\\vec{AB} + \\vec{AC}| = ${frad(a, 3)}$.` : `$\\vec{AB} - \\vec{AC} = \\vec{CB}$ nên $|\\vec{AB} - \\vec{AC}| = CB = ${a}$.`);
}

// Bài 9. Tích của một vectơ với một số
function tichso(lv) {
  const ratio = (pos, names) => { // chọn hai vectơ trên cùng một đường thẳng, tìm k để vectơ thứ nhất = k · vectơ thứ hai
    let X, Y, Z, W; do { [X, Y] = shuffle(names.slice()).slice(0, 2); [Z, W] = shuffle(names.slice()).slice(0, 2); } while (X + Y === Z + W);
    return [X + Y, Z + W, pos[Y] - pos[X], pos[W] - pos[Z]];
  };
  if (lv < 3) {
    let pos, intro, fig;
    if (lv === 1) {
      let a, b; do { a = ri(1, 4); b = ri(2, 6); } while (a >= b || gcd(a, b) !== 1);
      pos = { A: 0, M: a, B: b }; intro = `Cho đoạn thẳng $AB$ và điểm $M$ thuộc đoạn $AB$ sao cho $AM = ${fr(a, b)}AB$.`;
      fig = { kind: 'geo', data: { P: { A: [0, 0], M: [a, 0], B: [b, 0] }, seg: ['AB'] } };
    } else {
      pos = { A: 0, G: 2, M: 3 }; intro = 'Cho tam giác $ABC$ có trọng tâm $G$, $M$ là trung điểm của $BC$.';
      fig = { kind: 'geo', data: { P: { A: [1.2, 3], B: [0, 0], C: [4, 0], M: [2, 0], G: [1.733, 1] }, seg: ['AB', 'BC', 'CA', 'AM'], tick: [['BM', 1], ['MC', 1]] } };
    }
    const [u, v, nu, nv] = ratio(pos, Object.keys(pos));
    return mc(`${intro} Tìm số $k$ thoả mãn $${vc(u)} = k${vc(v)}$.`, fr(nu, nv), [fr(-nu, nv), fr(nv, nu), fr(-nv, nu), fr(nu + nv, nv)],
      `Đặt các điểm trên một trục: ${Object.entries(pos).map(([n, x]) => `$${n}$ ứng với $${x}$`).join(', ')} (đơn vị bằng nhau). Khi đó $${vc(u)}$ ứng với $${nu}$, $${vc(v)}$ ứng với $${nv}$ nên $k = ${fr(nu, nv)}$ (dấu âm khi hai vectơ ngược hướng).`, fig, (x) => `$k = ${x}$`);
  }
  let a, b; do { a = ri(1, 4); b = ri(2, 5); } while (a >= b || gcd(a, b) !== 1);
  const E = (m, n) => `${m}\\vec{AB} + ${n}\\vec{AC}`, c1 = cf(b - a, b), c2 = cf(a, b);
  return mc(`Cho tam giác $ABC$, điểm $M$ thuộc cạnh $BC$ sao cho $BM = ${fr(a, b)}BC$. Khẳng định nào sau đây đúng?`, `$\\vec{AM} = ${E(c1, c2)}$`,
    [`$\\vec{AM} = ${E(c2, c1)}$`, `$\\vec{AM} = ${E(cf(b + a, b), cf(-a, b))}$`.replace('+ -', '- '), `$\\vec{AM} = ${E(c2, c2)}$`, `$\\vec{AM} = ${E('', c2)}$`],
    `$\\vec{AM} = \\vec{AB} + \\vec{BM} = \\vec{AB} + ${fr(a, b)}\\vec{BC} = \\vec{AB} + ${fr(a, b)}(\\vec{AC} - \\vec{AB}) = ${E(c1, c2)}$.`,
    { kind: 'geo', data: { P: { A: [1.3, 3], B: [0, 0], C: [5, 0], M: [(5 * a) / b, 0] }, seg: ['AB', 'BC', 'CA', 'AM'] } }, txt);
}

// Bài 10. Vectơ trong mặt phẳng toạ độ
function toadovt(lv) {
  if (lv === 1) {
    const x1 = ri(-6, 6), y1 = ri(-6, 6), x2 = ri(-6, 6), y2 = ri(-6, 6);
    if (x1 === x2 && y1 === y2) throw new Error('lại');
    return mc(`Trong mặt phẳng toạ độ $Oxy$, cho $A${pt(x1, y1)}$ và $B${pt(x2, y2)}$. Toạ độ của vectơ $\\vec{AB}$ là`, pt(x2 - x1, y2 - y1),
      [pt(x1 - x2, y1 - y2), pt(x1 + x2, y1 + y2), pt(y2 - y1, x2 - x1), pt(x2 - y1, y2 - x1)], `$\\vec{AB} = (x_B - x_A; y_B - y_A) = (${x2} - ${p(x1)}; ${y2} - ${p(y1)}) = ${pt(x2 - x1, y2 - y1)}$.`);
  }
  if (lv === 2) {
    const a = ri(-5, 5), b = ri(-5, 5), c = ri(-5, 5), d = ri(-5, 5), m = nz(-3, 3), n = nz(-3, 3);
    const W = (mm, nn) => pt(mm * a + nn * c, mm * b + nn * d), lab = `${m === 1 ? '' : m === -1 ? '-' : m}\\vec{u} ${n < 0 ? '-' : '+'} ${Math.abs(n) === 1 ? '' : Math.abs(n)}\\vec{v}`;
    return mc(`Cho $\\vec{u} = ${pt(a, b)}$ và $\\vec{v} = ${pt(c, d)}$. Toạ độ của vectơ $${lab}$ là`, W(m, n), [W(m, -n), W(n, m), W(1, 1), W(-m, n)],
      `$${lab} = (${m} \\cdot ${p(a)} + ${p(n)} \\cdot ${p(c)}; ${m} \\cdot ${p(b)} + ${p(n)} \\cdot ${p(d)}) = ${W(m, n)}$.`);
  }
  const P3 = () => [ri(-5, 5), ri(-5, 5)], [A, B, C] = [P3(), P3(), P3()];
  if ((B[0] - A[0]) * (C[1] - A[1]) === (B[1] - A[1]) * (C[0] - A[0])) throw new Error('thẳng hàng');
  if (Math.random() < 0.5) {
    const Dd = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
    return mc(`Cho $A${pt(...A)}$, $B${pt(...B)}$, $C${pt(...C)}$. Tìm toạ độ điểm $D$ để $ABCD$ là hình bình hành.`, `D${pt(...Dd)}`,
      [`D${pt(B[0] + C[0] - A[0], B[1] + C[1] - A[1])}`, `D${pt(A[0] + B[0] - C[0], A[1] + B[1] - C[1])}`, `D${pt(B[0] - A[0] - C[0], B[1] - A[1] - C[1])}`],
      `$ABCD$ là hình bình hành $\\Leftrightarrow \\vec{AD} = \\vec{BC}$ $\\Leftrightarrow D = A + C - B$: $x_D = ${A[0]} + ${p(C[0])} - ${p(B[0])} = ${Dd[0]}$, $y_D = ${A[1]} + ${p(C[1])} - ${p(B[1])} = ${Dd[1]}$.`);
  }
  const s = [A[0] + B[0], A[1] + B[1]], Cg = [3 * ri(-2, 2) - s[0], 3 * ri(-2, 2) - s[1]], G = [(s[0] + Cg[0]) / 3, (s[1] + Cg[1]) / 3];
  return mc(`Cho tam giác $ABC$ với $A${pt(...A)}$, $B${pt(...B)}$, $C${pt(...Cg)}$. Toạ độ trọng tâm $G$ của tam giác là`, `G${pt(...G)}`,
    [`G${pt(s[0] + Cg[0], s[1] + Cg[1])}`, `G${pt(G[1], G[0])}`, `G${pt(fr(s[0] + Cg[0], 2), fr(s[1] + Cg[1], 2))}`, `G${pt(-G[0], -G[1])}`],
    `$x_G = \\frac{x_A + x_B + x_C}{3} = \\frac{${s[0] + Cg[0]}}{3} = ${G[0]}$, $y_G = \\frac{${s[1] + Cg[1]}}{3} = ${G[1]}$.`);
}

// Bài 11. Tích vô hướng của hai vectơ
function vohuong(lv) {
  if (lv === 1) {
    const a = ri(-6, 6), b = ri(-6, 6), c = ri(-6, 6), d = ri(-6, 6);
    return mc(`Cho $\\vec{u} = ${pt(a, b)}$, $\\vec{v} = ${pt(c, d)}$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng`, a * c + b * d, [a * d + b * c, a * c - b * d, a + b + c + d, -(a * c + b * d)],
      `$\\vec{u} \\cdot \\vec{v} = x_1x_2 + y_1y_2 = ${a} \\cdot ${p(c)} + ${b} \\cdot ${p(d)} = ${a * c + b * d}$.`);
  }
  if (lv === 2) {
    let pp, q; do { pp = ri(-3, 3); q = ri(-3, 3); } while (!pp && !q);
    const k1 = ri(1, 2), k2 = ri(1, 2), ang = pick([45, 90, 135, 180, 45, 90]);
    const R = { 45: [pp - q, pp + q], 90: [-q, pp], 135: [-pp - q, pp - q], 180: [-pp, -q] }[ang];
    const u = [k1 * pp, k1 * q], v = [k2 * R[0], k2 * R[1]], dot = u[0] * v[0] + u[1] * v[1];
    return mc(`Góc giữa hai vectơ $\\vec{u} = ${pt(...u)}$ và $\\vec{v} = ${pt(...v)}$ bằng`, ang, [45, 60, 90, 120, 135, 150, 180].filter((x) => x !== ang).slice(0, 3).concat([180 - ang || 30]),
      `$\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|} = \\frac{${dot}}{${rad(u[0] ** 2 + u[1] ** 2)} \\cdot ${rad(v[0] ** 2 + v[1] ** 2)}} = ${LG.cos[ANG.indexOf(ang)]}$ nên góc giữa hai vectơ là $${deg(ang)}$.`, null, D);
  }
  if (Math.random() < 0.5) {
    let a, b, c; do { a = nz(-4, 4); b = nz(-5, 5); c = nz(-5, 5); } while ((b * c) % a);
    const m = (-b * c) / a;
    return mc(`Cho $\\vec{u} = ${pt(a, b)}$ và $\\vec{v} = (m; ${c})$. Tìm $m$ để $\\vec{u} \\perp \\vec{v}$.`, m, [-m, m + 1, (-a * c) / b === Math.round((-a * c) / b) ? (-a * c) / b : m - 2],
      `$\\vec{u} \\perp \\vec{v} \\Leftrightarrow \\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow ${a}m + ${p(b)} \\cdot ${p(c)} = 0 \\Leftrightarrow m = ${m}$.`, null, (x) => `$m = ${x}$`);
  }
  const a = ri(2, 8), k = ri(0, 1);
  if (k === 0) return mc(`Cho tam giác đều $ABC$ cạnh $${a}$. Tích vô hướng $\\vec{AB} \\cdot \\vec{AC}$ bằng`, fr(a * a, 2), [String(a * a), fr(-a * a, 2), frad(a * a, 3, 2), '0'],
    `$\\vec{AB} \\cdot \\vec{AC} = AB \\cdot AC \\cdot \\cos 60^\\circ = ${a} \\cdot ${a} \\cdot \\frac{1}{2} = ${fr(a * a, 2)}$.`);
  return mc(`Cho tam giác đều $ABC$ cạnh $${a}$. Tích vô hướng $\\vec{AB} \\cdot \\vec{BC}$ bằng`, fr(-a * a, 2), [fr(a * a, 2), String(a * a), String(-a * a), '0'],
    `Góc giữa $\\vec{AB}$ và $\\vec{BC}$ là $180^\\circ - 60^\\circ = 120^\\circ$ nên $\\vec{AB} \\cdot \\vec{BC} = ${a} \\cdot ${a} \\cdot \\cos 120^\\circ = ${fr(-a * a, 2)}$.`);
}

/* ===================== CHƯƠNG V. CÁC SỐ ĐẶC TRƯNG CỦA MẪU SỐ LIỆU KHÔNG GHÉP NHÓM ===================== */
const PLACE = ['hàng đơn vị', 'hàng phần mười', 'hàng phần trăm', 'hàng phần nghìn'];
const decStr = (n, k) => { const s = String(Math.abs(n)).padStart(k + 1, '0'); return (n < 0 ? '-' : '') + (k ? s.slice(0, -k) + ',' + s.slice(-k) : s); }; // số nguyên n chia 10^k
// Bài 12. Số gần đúng và sai số
function saiso(lv) {
  if (lv === 1) {
    const X = ri(100000, 999999), k = ri(1, 3), f = 10 ** (4 - k), r = Math.round(X / f), tr = Math.floor(X / f);
    const alt = (kk) => decStr(Math.round(X / 10 ** (4 - kk)), kk);
    return mc(`Quy tròn số $${decStr(X, 4)}$ đến ${PLACE[k]}.`, decStr(r, k), [r !== tr ? decStr(tr, k) : decStr(r + 1, k), alt(k === 1 ? 2 : k - 1), alt(k === 3 ? 2 : k + 1), decStr(r - 1, k)],
      `Chữ số ngay sau ${PLACE[k]} là $${String(X).padStart(5, '0')[String(X).length - 4 + k]}$; ${r !== tr ? 'lớn hơn hoặc bằng 5 nên cộng thêm 1 vào chữ số được giữ lại' : 'nhỏ hơn 5 nên giữ nguyên'}. Kết quả: $${decStr(r, k)}$.`);
  }
  if (lv === 2) {
    const a = ri(100000, 9999999), j = ri(1, 3), dd = ri(1, 9) * 10 ** j, R = (e) => Math.round(a / 10 ** e) * 10 ** e;
    const names = ['', 'hàng chục', 'hàng trăm', 'hàng nghìn', 'hàng chục nghìn'];
    return mc(`Cho số gần đúng $a = ${th(a)}$ với độ chính xác $d = ${dd}$. Số quy tròn của $a$ là`, th(R(j + 1)), [th(R(j)), th(R(j + 2)), th(Math.floor(a / 10 ** (j + 1)) * 10 ** (j + 1) + (R(j + 1) === Math.floor(a / 10 ** (j + 1)) * 10 ** (j + 1) ? 10 ** (j + 1) : 0))],
      `Độ chính xác $d = ${dd}$ đến ${names[j]} nên ta quy tròn $a$ đến hàng liền trước, tức ${names[j + 1]}: được $${th(R(j + 1))}$.`, null, (v) => `$${v}$`);
  }
  const a = pick([10, 20, 25, 40, 50, 80, 100, 125, 200, 250]), dd = pick([0.1, 0.2, 0.5, 1, 2]), rel = (dd / a) * 100;
  if (rel >= 10) throw new Error('lại');
  const S = (v) => `${String(+v.toFixed(4)).replace('.', ',')}\\%`;
  return mc(`Đo chiều dài một vật được kết quả $l = ${a} \\pm ${String(dd).replace('.', ',')}$ (cm). Sai số tương đối của phép đo không vượt quá`, S(rel), [S(rel / 100), S(dd), S(rel * 10), S(rel / 10)],
    `Sai số tương đối $\\delta \\le \\frac{d}{|a|} = \\frac{${String(dd).replace('.', ',')}}{${a}} = ${S(rel)}$.`);
}

/** Mẫu số liệu nguyên có trung bình là số nguyên. */
function sample(n, lo, hi) {
  for (;;) {
    const m = ri(lo + 2, hi - 2), xs = Array.from({ length: n - 1 }, () => ri(lo, hi)), last = m * n - sum(xs);
    if (last >= lo && last <= hi) return { xs: shuffle(xs.concat([last])), m };
  }
}
const median = (s) => { const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const quart = (xs) => { const s = xs.slice().sort((a, b) => a - b), n = s.length, h = Math.floor(n / 2); return [median(s.slice(0, h)), median(s), median(s.slice(n - h))]; };
const dcs = (v) => String(+v.toFixed(2)).replace('.', ',');
// Bài 13. Các số đặc trưng đo xu thế trung tâm
function trungtam(lv) {
  if (lv === 1) {
    const { xs, m } = sample(ri(5, 8), 3, 10);
    return mc(`Điểm kiểm tra môn Toán của một nhóm học sinh: $${xs.join('; ')}$. Số trung bình của mẫu số liệu là`, m, [m + 1, m - 1, Math.max(...xs), median(xs.slice().sort((a, b) => a - b)) === m ? m + 2 : median(xs.slice().sort((a, b) => a - b))].filter(Number.isInteger),
      `$\\overline{x} = \\frac{${xs.join(' + ')}}{${xs.length}} = \\frac{${sum(xs)}}{${xs.length}} = ${m}$.`);
  }
  if (lv === 2) {
    const n = ri(6, 9), xs = Array.from({ length: n }, () => ri(1, 20)), s = xs.slice().sort((a, b) => a - b), md = median(s);
    const raw = n % 2 ? xs[(n - 1) / 2] : (xs[n / 2 - 1] + xs[n / 2]) / 2;
    return mc(`Cho mẫu số liệu: $${xs.join('; ')}$. Trung vị của mẫu số liệu là`, dcs(md), [dcs(raw), dcs(s[Math.floor(n / 2)] + (n % 2 ? 1 : 0)), dcs(sum(xs) / n), dcs(md + 1), dcs(md - 0.5)],
      `Sắp xếp tăng dần: $${s.join('; ')}$ ($n = ${n}$). ${n % 2 ? `Trung vị là số ở vị trí thứ $${(n + 1) / 2}$: $M_e = ${md}$.` : `Trung vị là trung bình cộng hai số ở vị trí $${n / 2}$ và $${n / 2 + 1}$: $M_e = \\frac{${s[n / 2 - 1]} + ${s[n / 2]}}{2} = ${dcs(md)}$.`}`);
  }
  const n = ri(7, 11), xs = Array.from({ length: n }, () => ri(1, 30)), s = xs.slice().sort((a, b) => a - b), [q1, q2, q3] = quart(xs), first = Math.random() < 0.5;
  return mc(`Cho mẫu số liệu: $${xs.join('; ')}$. Tứ phân vị thứ ${first ? 'nhất $Q_1$' : 'ba $Q_3$'} của mẫu số liệu là`, dcs(first ? q1 : q3), [dcs(first ? q3 : q1), dcs(q2), dcs(first ? s[1] : s[n - 2]), dcs((first ? q1 : q3) + 1)],
    `Sắp xếp: $${s.join('; ')}$. Trung vị $Q_2 = ${dcs(q2)}$. $Q_1$ là trung vị của nửa dưới, $Q_3$ là trung vị của nửa trên${n % 2 ? ' (không tính $Q_2$)' : ''}: $Q_1 = ${dcs(q1)}$, $Q_3 = ${dcs(q3)}$.`);
}

// Bài 14. Các số đặc trưng đo độ phân tán
function phantan(lv) {
  if (lv === 1) {
    const xs = Array.from({ length: ri(6, 9) }, () => ri(10, 50)), M = Math.max(...xs), m = Math.min(...xs);
    if (M === m) throw new Error('lại');
    return mc(`Nhiệt độ cao nhất (°C) của một số ngày: $${xs.join('; ')}$. Khoảng biến thiên của mẫu số liệu là`, M - m, [M, M + m, xs.length, M - m + 1],
      `Khoảng biến thiên $R = x_{max} - x_{min} = ${M} - ${m} = ${M - m}$.`);
  }
  if (lv === 2) {
    const { xs, m } = sample(ri(4, 6), 1, 12), S = sum(xs.map((x) => (x - m) ** 2)), n = xs.length;
    return mc(`Cho mẫu số liệu: $${xs.join('; ')}$. Phương sai của mẫu số liệu là`, fr(S, n), [fr(S, n - 1), String(S), rad(S) === fr(S, n) ? fr(S + 1, n) : fr(S, n * n), fr(sum(xs.map((x) => Math.abs(x - m))), n)],
      `Số trung bình $\\overline{x} = ${m}$. Phương sai $s^2 = \\frac{1}{n}\\sum (x_i - \\overline{x})^2 = \\frac{${xs.map((x) => `${p(x - m)}^2`).join(' + ')}}{${n}} = ${fr(S, n)}$.`);
  }
  const n = ri(7, 11), xs = Array.from({ length: n }, () => ri(1, 40)), s = xs.slice().sort((a, b) => a - b), [q1, , q3] = quart(xs);
  return mc(`Cho mẫu số liệu: $${xs.join('; ')}$. Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu là`, dcs(q3 - q1), [dcs(q3), dcs(q1), dcs(s[n - 1] - s[0]), dcs(q3 - q1 + 1)],
    `Sắp xếp: $${s.join('; ')}$. $Q_1 = ${dcs(q1)}$, $Q_3 = ${dcs(q3)}$ nên $\\Delta_Q = Q_3 - Q_1 = ${dcs(q3 - q1)}$.`);
}

/* ===================== CHƯƠNG VI. HÀM SỐ, ĐỒ THỊ VÀ ỨNG DỤNG ===================== */
// Bài 15. Hàm số
function hamso(lv) {
  if (lv === 1) {
    const a = nz(-3, 3), b = ri(-5, 5), c = ri(-6, 6), t = nz(-3, 3), f = (x) => a * x * x + b * x + c;
    return mc(`Cho hàm số $f(x) = ${poly([a, b, c])}$. Giá trị $f(${t})$ bằng`, f(t), [-a * t * t + b * t + c, a * t * t - b * t + c, 2 * a * t + b * t + c, f(-t)],
      `$f(${t}) = ${a} \\cdot ${p(t)}^2 + ${p(b)} \\cdot ${p(t)} + ${p(c)} = ${f(t)}$.`);
  }
  if (lv === 2) {
    const a = nz(-6, 6), k = ri(0, 3), lin = poly([1, -a]), m = ri(1, 5);
    const Ds = { R: `\\R \\setminus \\{${a}\\}`, Rn: `\\R \\setminus \\{${-a}\\}`, cl: `[${a}; +\\infty)`, op: `(${a}; +\\infty)`, lc: `(-\\infty; ${a}]`, lo: `(-\\infty; ${a})` };
    const C = [[`y = \\frac{${m}}{${lin}}`, 'R', ['op', 'cl', 'Rn'], `Hàm số xác định khi $${lin} \\ne 0 \\Leftrightarrow x \\ne ${a}$.`],
      [`y = \\sqrt{${lin}}`, 'cl', ['op', 'lc', 'R'], `Hàm số xác định khi $${lin} \\ge 0 \\Leftrightarrow x \\ge ${a}$.`],
      [`y = \\frac{${m}}{\\sqrt{${lin}}}`, 'op', ['cl', 'R', 'lo'], `Hàm số xác định khi $${lin} > 0 \\Leftrightarrow x > ${a}$.`],
      [`y = \\sqrt{${poly([-1, a])}}`, 'lc', ['cl', 'lo', 'R'], `Hàm số xác định khi $${poly([-1, a])} \\ge 0 \\Leftrightarrow x \\le ${a}$.`]][k];
    return mc(`Tập xác định của hàm số $${C[0]}$ là`, `D = ${Ds[C[1]]}`, C[2].map((x) => `D = ${Ds[x]}`), C[3]);
  }
  const a = ri(-2, 2), m = nz(-3, 3), n = ri(-4, 4), k = ri(-4, 4), f1 = (x) => m * x + n, f2 = (x) => x * x + k;
  const t1 = ri(a, a + 3), t2 = ri(a - 3, a - 1);
  return mc(`Cho hàm số $f(x) = \\sys{${poly([m, n])} \\text{ khi } x \\ge ${a}}{${poly([1, 0, k])} \\text{ khi } x < ${a}}$. Tính $f(${t1}) + f(${t2})$.`, f1(t1) + f2(t2),
    [f2(t1) + f1(t2), f1(t1) + f1(t2), f2(t1) + f2(t2), f1(t1) - f2(t2)],
    `Vì $${t1} \\ge ${a}$ nên $f(${t1}) = ${f1(t1)}$; vì $${t2} < ${a}$ nên $f(${t2}) = ${p(t2)}^2 + ${p(k)} = ${f2(t2)}$. Tổng bằng $${f1(t1) + f2(t2)}$.`);
}

// Bài 16. Hàm số bậc hai
function hsb2(lv) {
  const h = nz(-3, 3), k = ri(-4, 4), a = nz(-2, 2), b = -2 * a * h, c = a * h * h + k;
  if (lv === 1) {
    if (Math.random() < 0.5) return mc(`Toạ độ đỉnh $I$ của parabol $y = ${poly([a, b, c])}$ là`, `I${pt(h, k)}`, [`I${pt(-h, k)}`, `I${pt(h, -k)}`, `I${pt(k, h)}`, `I${pt(-h, c)}`],
      `$x_I = -\\frac{b}{2a} = -\\frac{${b}}{${2 * a}} = ${h}$, $y_I = f(${h}) = ${k}$.`);
    return mc(`Trục đối xứng của parabol $y = ${poly([a, b, c])}$ là đường thẳng`, `x = ${h}`, [`x = ${-h}`, `y = ${h}`, `x = ${b}`, `x = ${k}`],
      `Trục đối xứng là $x = -\\frac{b}{2a} = -\\frac{${b}}{${2 * a}} = ${h}$.`);
  }
  if (lv === 2) {
    const up = Math.random() < 0.5, inc = a > 0 ? iv(h, INF) : iv(NINF, h), dec = a > 0 ? iv(NINF, h) : iv(h, INF);
    return mc(`Hàm số $y = ${poly([a, b, c])}$ ${up ? 'đồng biến' : 'nghịch biến'} trên khoảng nào?`, up ? inc : dec, [up ? dec : inc, iv(-h, INF), iv(NINF, -h), iv(k, INF)],
      `$a = ${a} ${a > 0 ? '> 0' : '< 0'}$, đỉnh có hoành độ $x = ${h}$. Hàm số ${a > 0 ? 'nghịch biến trên $(-\\infty; ' + h + ')$ và đồng biến trên $(' + h + '; +\\infty)$' : 'đồng biến trên $(-\\infty; ' + h + ')$ và nghịch biến trên $(' + h + '; +\\infty)$'}.`);
  }
  const A = Math.sign(a) * pick([1, 0.5]), H = nz(-2, 2), K = ri(-3, 3), B = -2 * A * H, C = A * H * H + K;
  if (Math.abs(C) < 0.4) throw new Error('lại');
  const S = (x) => (x > 0 ? '> 0' : '< 0'), ans = `$a ${S(A)}, b ${S(B)}, c ${S(C)}$`, all = [];
  for (const sa of [1, -1]) for (const sb of [1, -1]) for (const sc of [1, -1]) all.push(`$a ${S(sa)}, b ${S(sb)}, c ${S(sc)}$`);
  const lo = Math.min(K, C, 0), hi = Math.max(K, C, 0), yr = A > 0 ? [lo - 1, hi + 4] : [lo - 4, hi + 1];
  return mc('Cho parabol $y = ax^2 + bx + c$ có đồ thị như hình. Khẳng định nào sau đây đúng?', ans, shuffle(all.filter((x) => x !== ans)).slice(0, 3),
    `Parabol ${A > 0 ? 'quay bề lõm lên trên nên $a > 0$' : 'quay bề lõm xuống dưới nên $a < 0$'}. Đỉnh có hoành độ $-\\frac{b}{2a} ${H > 0 ? '> 0' : '< 0'}$ nên $a$, $b$ ${B * A > 0 ? 'cùng dấu' : 'trái dấu'}, suy ra $b ${S(B)}$. Đồ thị cắt trục $Oy$ tại điểm có tung độ $c$ ${C > 0 ? 'dương' : 'âm'}.`,
    { kind: 'coord', data: { x: [-5, 5], y: yr, curves: [{ a: A, b: B, c: C }] } }, txt);
}

// Bài 17. Dấu của tam thức bậc hai
function dautamthuc(lv) {
  let r1, r2; do { r1 = ri(-5, 5); r2 = ri(-5, 5); } while (r1 >= r2);
  const IN = (st) => (st ? iv(r1, r2) : iv(r1, r2, '[', ']')), OUT = (st) => (st ? `(-\\infty; ${r1}) \\cup (${r2}; +\\infty)` : `(-\\infty; ${r1}] \\cup [${r2}; +\\infty)`);
  if (lv === 1) {
    const a = pick([1, -1]), neg0 = Math.random() < 0.5, inside = (a > 0) === neg0;
    return mc(`Cho tam thức bậc hai $f(x)$ có bảng xét dấu như hình. $f(x) ${neg0 ? '< 0' : '> 0'}$ khi và chỉ khi $x$ thuộc`, inside ? IN(1) : OUT(1), [inside ? OUT(1) : IN(1), inside ? IN(0) : OUT(0), iv(NINF, r1), iv(r2, INF)],
      `Đọc bảng: $f(x) ${a > 0 ? '> 0' : '< 0'}$ ở ngoài khoảng hai nghiệm và $f(x) ${a > 0 ? '< 0' : '> 0'}$ trong khoảng $(${r1}; ${r2})$.`,
      { kind: 'bbt', data: { xs: ['−∞', String(r1), String(r2), '+∞'], at: ['', '0', '0', ''], sg: a > 0 ? ['+', '-', '+'] : ['-', '+', '-'], dn: 'f(x)' } });
  }
  if (lv === 2) {
    const a = pick([1, -1, 2, -2, 1]), rel = pick(RELS), st = rel === '<' || rel === '>', inside = (a > 0) === (rel === '<' || rel === '\\le');
    return mc(`Tập nghiệm của bất phương trình $${poly([a, -a * (r1 + r2), a * r1 * r2])} ${rel} 0$ là`, inside ? IN(st) : OUT(st), [inside ? OUT(st) : IN(st), inside ? IN(!st) : OUT(!st), inside ? OUT(!st) : IN(!st)],
      `Tam thức có hai nghiệm $x_1 = ${r1}$, $x_2 = ${r2}$ và hệ số $a = ${a} ${a > 0 ? '> 0' : '< 0'}$: tam thức ${a > 0 ? 'âm' : 'dương'} trong khoảng hai nghiệm, ${a > 0 ? 'dương' : 'âm'} ngoài khoảng hai nghiệm. Vậy tập nghiệm là $${inside ? IN(st) : OUT(st)}$.`);
  }
  const s = ri(1, 6), strict = Math.random() < 0.5;
  const ans = strict ? `-${s} < m < ${s}` : `-${s} \\le m \\le ${s}`;
  return mc(`Tìm tất cả giá trị của tham số $m$ để $x^2 - 2mx + ${s * s} ${strict ? '> 0' : '\\ge 0'}$ với mọi $x \\in \\R$.`, ans,
    [strict ? `-${s} \\le m \\le ${s}` : `-${s} < m < ${s}`, `m < -${s} \\text{ hoặc } m > ${s}`, `0 < m < ${s}`, `m < ${s}`],
    `Hệ số $a = 1 > 0$ nên cần $\\Delta' = m^2 - ${s * s} ${strict ? '< 0' : '\\le 0'} \\Leftrightarrow ${ans}$.`);
}

// Bài 18. Phương trình quy về phương trình bậc hai
function ptquyve(lv) {
  if (lv === 1) {
    let a, c; do { a = ri(1, 5); c = ri(1, 5); } while (a === c);
    const x0 = ri(-3, 5), v = ri(0, 10), b = v - a * x0, d = v - c * x0;
    return mc(`Nghiệm của phương trình $\\sqrt{${poly([a, b])}} = \\sqrt{${poly([c, d])}}$ là`, `$x = ${x0}$`, [`$x = ${-x0}$`, `$x = ${x0 + 1}$`, 'Vô nghiệm', `$x = ${x0 - 2}$`],
      `Bình phương hai vế: $${poly([a, b])} = ${poly([c, d])} \\Rightarrow x = ${x0}$. Thử lại: $${a} \\cdot ${p(x0)} + ${p(b)} = ${v} \\ge 0$ thoả mãn. Vậy $x = ${x0}$.`, null, txt);
  }
  if (lv === 2) {
    const q = ri(-2, 4), t = ri(2, 5), x0 = q + t, pp = t * t - x0, x1 = q + 1 - t;
    return mc(`Tập nghiệm của phương trình $\\sqrt{${poly([1, pp])}} = ${poly([1, -q])}$ là`, `S = \\{${x0}\\}`, [`S = \\{${x1}\\}`, `S = \\{${Math.min(x0, x1)}; ${Math.max(x0, x1)}\\}`, 'S = \\varnothing'],
      `Bình phương hai vế: $${poly([1, pp])} = (${poly([1, -q])})^2 \\Leftrightarrow ${poly([1, -(2 * q + 1), q * q - pp])} = 0 \\Leftrightarrow x = ${x0}$ hoặc $x = ${x1}$. Thử lại (cần $${poly([1, -q])} \\ge 0$): chỉ $x = ${x0}$ thoả mãn.`);
  }
  let d, r1, r2, ok;
  do { d = ri(-3, 3); r1 = ri(-5, 5); r2 = ri(-5, 5); ok = [r1, r2].filter((r) => r + d >= 0); } while (r1 === r2 || !ok.length);
  const b = 2 * d - (r1 + r2), c = r1 * r2 + d * d, S = sum(ok);
  return mc(`Tổng các nghiệm của phương trình $\\sqrt{${poly([2, b, c])}} = ${poly([1, d])}$ là`, S, [r1 + r2, -(r1 + r2), ok.length === 2 ? Math.max(r1, r2) : r1 + r2 - S + 1, S + 1],
    `Điều kiện $${poly([1, d])} \\ge 0 \\Leftrightarrow x \\ge ${-d}$. Bình phương: $${poly([2, b, c])} = (${poly([1, d])})^2 \\Leftrightarrow ${poly([1, b - 2 * d, c - d * d])} = 0 \\Leftrightarrow x = ${r1}$ hoặc $x = ${r2}$. Đối chiếu điều kiện, nghiệm là ${ok.map((x) => `$x = ${x}$`).join(' và ')}. Tổng bằng $${S}$.`);
}

/* ===================== CHƯƠNG VII. PHƯƠNG PHÁP TOẠ ĐỘ TRONG MẶT PHẲNG ===================== */
const LE = (v) => `$${eqLine(...v)}$`;
// Bài 19. Phương trình đường thẳng
function ptdt(lv) {
  if (lv === 1) {
    let a, b; do { a = nz(-6, 6); b = nz(-6, 6); } while (Math.abs(a) === Math.abs(b));
    const c = ri(-9, 9), E = `${eqLine(a, b, c)}`;
    if (Math.random() < 0.5) return mc(`Một vectơ pháp tuyến của đường thẳng $\\Delta: ${E}$ là`, `\\vec{n} = ${pt(a, b)}`, [`\\vec{n} = ${pt(b, a)}`, `\\vec{n} = ${pt(-b, a)}`, `\\vec{n} = ${pt(a, -b)}`],
      `Đường thẳng $ax + by + c = 0$ có một vectơ pháp tuyến $\\vec{n} = (a; b) = ${pt(a, b)}$.`);
    const u = Math.random() < 0.5 ? pt(-b, a) : pt(b, -a);
    return mc(`Một vectơ chỉ phương của đường thẳng $\\Delta: ${E}$ là`, `\\vec{u} = ${u}`, [`\\vec{u} = ${pt(a, b)}`, `\\vec{u} = ${pt(b, a)}`, `\\vec{u} = ${pt(a, -b)}`],
      `Vectơ pháp tuyến $\\vec{n} = ${pt(a, b)}$ nên vectơ chỉ phương là $\\vec{u} = (-b; a) = ${pt(-b, a)}$ (hoặc vectơ cùng phương như $${pt(b, -a)}$).`);
  }
  const x0 = ri(-5, 5), y0 = ri(-5, 5);
  if (lv === 2) {
    const a = nz(-5, 5), b = nz(-5, 5);
    if (Math.random() < 0.5) {
      const c = -(a * x0 + b * y0);
      return mc(`Phương trình đường thẳng đi qua $M${pt(x0, y0)}$ và có vectơ pháp tuyến $\\vec{n} = ${pt(a, b)}$ là`, LE([a, b, c]), [LE([a, b, -c]), LE([b, a, -(b * x0 + a * y0)]), LE([x0, y0, -(a * x0 + b * y0)]), LE([-b, a, b * x0 - a * y0])],
        `$${a}(x - ${p(x0)}) + ${p(b)}(y - ${p(y0)}) = 0 \\Leftrightarrow ${eqLine(a, b, c)}$.`, null, txt);
    }
    const n = prim([b, -a, -(b * x0 - a * y0)]), w = prim([a, b, -(a * x0 + b * y0)]);
    return mc(`Phương trình tổng quát của đường thẳng đi qua $M${pt(x0, y0)}$ và có vectơ chỉ phương $\\vec{u} = ${pt(a, b)}$ là`, LE(n), [LE(w), LE([n[0], n[1], -n[2]]), LE(prim([-b, -a, b * x0 + a * y0]))],
      `Vectơ pháp tuyến $\\vec{n} = (b; -a) = ${pt(b, -a)}$. Phương trình: $${b}(x - ${p(x0)}) ${-a < 0 ? '-' : '+'} ${Math.abs(a)}(y - ${p(y0)}) = 0 \\Leftrightarrow ${eqLine(...n)}$.`, null, txt);
  }
  const x1 = ri(-5, 5), y1 = ri(-5, 5), dx = x1 - x0, dy = y1 - y0;
  if (!dx || !dy) throw new Error('lại');
  const n = prim([dy, -dx, -(dy * x0 - dx * y0)]), w = prim([dx, dy, -(dx * x0 + dy * y0)]);
  return mc(`Phương trình tổng quát của đường thẳng đi qua hai điểm $A${pt(x0, y0)}$ và $B${pt(x1, y1)}$ là`, LE(n), [LE(w), LE([n[0], n[1], -n[2]]), LE([n[1], n[0], n[2]])],
    `$\\vec{AB} = ${pt(dx, dy)}$ là vectơ chỉ phương nên $\\vec{n} = ${pt(dy, -dx)}$ là vectơ pháp tuyến. Phương trình: $${dy}(x - ${p(x0)}) ${-dx < 0 ? '-' : '+'} ${Math.abs(dx)}(y - ${p(y0)}) = 0 \\Leftrightarrow ${eqLine(...n)}$.`, null, txt);
}

const NV = [[3, 4], [4, 3], [5, 12], [12, 5], [6, 8], [8, 6], [8, 15], [15, 8]];
// Bài 20. Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách
function vitridt(lv) {
  if (lv === 1) {
    const [u, w] = pick(NV), a = u * pick([1, -1]), b = w * pick([1, -1]), L = Math.hypot(a, b), x0 = ri(-5, 5), y0 = ri(-5, 5), c = ri(-12, 12), v = a * x0 + b * y0 + c;
    if (!v) throw new Error('lại');
    return mc(`Khoảng cách từ điểm $M${pt(x0, y0)}$ đến đường thẳng $\\Delta: ${eqLine(a, b, c)}$ bằng`, fr(Math.abs(v), L), [fr(Math.abs(v), L * L), String(Math.abs(v)), fr(Math.abs(a * x0 + b * y0 - c), L), fr(Math.abs(v) + L, L)],
      `$d(M, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}} = \\frac{|${a} \\cdot ${p(x0)} + ${p(b)} \\cdot ${p(y0)} + ${p(c)}|}{\\sqrt{${a * a} + ${b * b}}} = ${fr(Math.abs(v), L)}$.`);
  }
  if (lv === 2) {
    if (Math.random() < 0.5) {
      const n1 = pick(NV), n2 = pick(NV), a1 = n1[0], b1 = n1[1] * pick([1, -1]), a2 = n2[0], b2 = n2[1] * pick([1, -1]), dot = a1 * a2 + b1 * b2, L = Math.hypot(a1, b1) * Math.hypot(a2, b2);
      return mc(`Tính côsin của góc giữa hai đường thẳng $d_1: ${eqLine(a1, b1, ri(-5, 5))}$ và $d_2: ${eqLine(a2, b2, ri(-5, 5))}$.`, fr(Math.abs(dot), L),
        [dot < 0 ? fr(dot, L) : fr(-dot, L), fr(Math.abs(a1 * b2 - a2 * b1), L), fr(Math.abs(dot), Math.round(L / 2) || 1), fr(Math.abs(dot) + 1, L)],
        `$\\cos(d_1, d_2) = \\frac{|\\vec{n_1} \\cdot \\vec{n_2}|}{|\\vec{n_1}| \\cdot |\\vec{n_2}|} = \\frac{|${a1} \\cdot ${a2} + ${p(b1)} \\cdot ${p(b2)}|}{${Math.hypot(a1, b1)} \\cdot ${Math.hypot(a2, b2)}} = ${fr(Math.abs(dot), L)}$.`);
    }
    let pp, q; do { pp = ri(-3, 3); q = ri(-3, 3); } while (!pp || !q || Math.abs(pp) === Math.abs(q));
    const ang = pick([45, 90]), n2 = ang === 45 ? [pp - q, pp + q] : [-q, pp];
    return mc(`Góc giữa hai đường thẳng $d_1: ${eqLine(pp, q, ri(-5, 5))}$ và $d_2: ${eqLine(n2[0], n2[1], ri(-5, 5))}$ bằng`, ang, [30, 60, ang === 45 ? 90 : 45, 135],
      `$\\cos(d_1, d_2) = \\frac{|${pp} \\cdot ${p(n2[0])} + ${p(q)} \\cdot ${p(n2[1])}|}{${rad(pp * pp + q * q)} \\cdot ${rad(n2[0] ** 2 + n2[1] ** 2)}} = ${ang === 45 ? '\\frac{\\sqrt{2}}{2}' : '0'}$ nên góc bằng $${deg(ang)}$. Lưu ý góc giữa hai đường thẳng không vượt quá $90^\\circ$.`, null, D);
  }
  const a = nz(-4, 4), b = nz(-4, 4), c = ri(-6, 6), e = nz(-4, 4);
  if (Math.random() < 0.5) {
    if ((b * e) % a) throw new Error('lại');
    const m = (-b * e) / a, mp = (a * e) / b;
    return mc(`Tìm $m$ để hai đường thẳng $d_1: ${eqLine(a, b, c)}$ và $d_2: mx ${e < 0 ? '-' : '+'} ${Math.abs(e) === 1 ? '' : Math.abs(e)}y + 1 = 0$ vuông góc với nhau.`, m, [-m, Number.isInteger(mp) ? mp : m + 2, m + 1],
      `$d_1 \\perp d_2 \\Leftrightarrow \\vec{n_1} \\cdot \\vec{n_2} = 0 \\Leftrightarrow ${a}m + ${p(b)} \\cdot ${p(e)} = 0 \\Leftrightarrow m = ${m}$.`, null, (x) => `$m = ${x}$`);
  }
  const k = nz(-3, 3), kind = ri(0, 3);
  const L2 = kind === 0 ? [k * a, k * b, k * c + nz(-3, 3)] : kind === 1 ? [k * a, k * b, k * c] : kind === 2 ? [-b * k, a * k, ri(-5, 5)] : [a + nz(-2, 2), b, ri(-5, 5)];
  const pos = ['Song song', 'Trùng nhau', 'Vuông góc', 'Cắt nhau nhưng không vuông góc'];
  const real = L2[0] * b === L2[1] * a ? (L2[0] * c === L2[2] * a && L2[1] * c === L2[2] * b ? 1 : 0) : a * L2[0] + b * L2[1] === 0 ? 2 : 3;
  return mc(`Vị trí tương đối của hai đường thẳng $d_1: ${eqLine(a, b, c)}$ và $d_2: ${eqLine(...L2)}$ là`, pos[real], pos.filter((_, i) => i !== real),
    `So sánh hai vectơ pháp tuyến $\\vec{n_1} = ${pt(a, b)}$, $\\vec{n_2} = ${pt(L2[0], L2[1])}$: ${real < 2 ? `hai vectơ cùng phương nên hai đường thẳng song song hoặc trùng nhau; xét thêm hệ số tự do được kết luận: ${pos[real].toLowerCase()}` : real === 2 ? '$\\vec{n_1} \\cdot \\vec{n_2} = 0$ nên hai đường thẳng vuông góc' : 'hai vectơ không cùng phương và tích vô hướng khác 0 nên hai đường thẳng cắt nhau nhưng không vuông góc'}.`, null, txt);
}

// Bài 21. Đường tròn trong mặt phẳng toạ độ
function duongtron(lv) {
  const a = ri(-5, 5), b = ri(-5, 5);
  const std = (A, B, R2) => `${sq2('x', A)} + ${sq2('y', B)} = ${R2}`;
  if (lv === 1) {
    const R2 = ri(1, 40);
    return mc(`Đường tròn $(C): ${std(a, b, R2)}$ có tâm $I$ và bán kính $R$ là`, `I${pt(a, b)}, R = ${rad(R2)}`, [`I${pt(-a, -b)}, R = ${rad(R2)}`, `I${pt(a, b)}, R = ${R2}`, `I${pt(-a, -b)}, R = ${R2}`],
      `Đường tròn $(x - a)^2 + (y - b)^2 = R^2$ có tâm $I(a; b)$, bán kính $R$. Ở đây $I${pt(a, b)}$, $R = \\sqrt{${R2}} = ${rad(R2)}$.`);
  }
  if (lv === 2) {
    const R2 = ri(1, 30), c = a * a + b * b - R2, E = `${terms([[1, 'x^2'], [1, 'y^2'], [-2 * a, 'x'], [-2 * b, 'y'], [c, '']])} = 0`;
    if (!a && !b) throw new Error('lại');
    if (Math.random() < 0.5) return mc(`Tâm của đường tròn $(C): ${E}$ là`, `I${pt(a, b)}`, [`I${pt(-a, -b)}`, `I${pt(2 * a, 2 * b)}`, `I${pt(-2 * a, -2 * b)}`, `I${pt(b, a)}`],
      `Phương trình dạng $x^2 + y^2 - 2ax - 2by + c = 0$ có tâm $I(a; b)$: $-2a = ${-2 * a}$, $-2b = ${-2 * b}$ nên $I${pt(a, b)}$.`);
    return mc(`Bán kính của đường tròn $(C): ${E}$ là`, `R = ${rad(R2)}`, [`R = ${rad(4 * a * a + 4 * b * b - c)}`, `R = ${R2}`, a * a + b * b + c > 0 && a * a + b * b + c !== R2 ? `R = ${rad(a * a + b * b + c)}` : `R = ${rad(R2 + 1)}`],
      `Tâm $I${pt(a, b)}$, $c = ${c}$. $R = \\sqrt{a^2 + b^2 - c} = \\sqrt{${a * a} + ${b * b} - ${p(c)}} = ${rad(R2)}$.`);
  }
  let pp, q; do { pp = ri(-4, 4); q = ri(-4, 4); } while (!pp && !q);
  const xm = a + pp, ym = b + q, R2 = pp * pp + q * q;
  if (Math.random() < 0.5) {
    const T = prim([pp, q, -(pp * xm + q * ym)]);
    return mc(`Cho đường tròn $(C): ${std(a, b, R2)}$ và điểm $M${pt(xm, ym)}$ thuộc $(C)$. Phương trình tiếp tuyến của $(C)$ tại $M$ là`, LE(T),
      [LE(prim([-q, pp, q * xm - pp * ym])), LE([T[0], T[1], -T[2]]), LE(prim([pp, q, -(pp * a + q * b)]))],
      `Tâm $I${pt(a, b)}$. Tiếp tuyến tại $M$ vuông góc với $IM$ nên nhận $\\vec{IM} = ${pt(pp, q)}$ làm vectơ pháp tuyến: $${pp}(x - ${p(xm)}) + ${p(q)}(y - ${p(ym)}) = 0 \\Leftrightarrow ${eqLine(...T)}$.`, null, txt);
  }
  return mc(`Phương trình đường tròn có tâm $I${pt(a, b)}$ và đi qua điểm $A${pt(xm, ym)}$ là`, `$${std(a, b, R2)}$`, [`$${std(-a, -b, R2)}$`, `$${std(a, b, rad(R2))}$`, `$${std(xm, ym, R2)}$`],
    `Bán kính $R = IA = \\sqrt{${pp * pp} + ${q * q}} = ${rad(R2)}$ nên $R^2 = ${R2}$. Phương trình: $${std(a, b, R2)}$.`, null, txt);
}

// Bài 22. Ba đường conic
function conic(lv) {
  if (lv === 1) {
    const [a, b, c] = pick([[5, 4, 3], [5, 3, 4], [13, 12, 5], [13, 5, 12], [10, 8, 6], [10, 6, 8], [17, 15, 8], [17, 8, 15]]), k = ri(0, 2);
    const E = `\\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1`, fig = a <= 5 ? { kind: 'coord', data: { x: [-6, 6], y: [-5, 5], curves: [{ ell: [a, b] }], pts: [{ x: -c, y: 0, l: 'F₁' }, { x: c, y: 0, l: 'F₂' }] } } : null;
    const ex = `Elip có $a^2 = ${a * a}$, $b^2 = ${b * b}$ nên $c = \\sqrt{a^2 - b^2} = ${c}$.`;
    if (k === 0) return mc(`Tiêu cự của elip $(E): ${E}$ là`, 2 * c, [c, 2 * a, 2 * b, rad(4 * (a * a + b * b))], `${ex} Tiêu cự $2c = ${2 * c}$.`, fig);
    if (k === 1) return mc(`Độ dài trục lớn của elip $(E): ${E}$ là`, 2 * a, [a, 2 * b, 2 * c, a * a], `Trục lớn có độ dài $2a = 2 \\cdot ${a} = ${2 * a}$.`, fig);
    return mc(`Toạ độ các tiêu điểm của elip $(E): ${E}$ là`, `F_1(${-c}; 0), F_2(${c}; 0)`, [`F_1(${-a}; 0), F_2(${a}; 0)`, `F_1(0; ${-c}), F_2(0; ${c})`, `F_1(${-b}; 0), F_2(${b}; 0)`], `${ex} Tiêu điểm $F_1(-c; 0)$, $F_2(c; 0)$.`, fig);
  }
  if (lv === 2) {
    const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10]]), E = `\\frac{x^2}{${a * a}} - \\frac{y^2}{${b * b}} = 1`;
    const fig = a <= 4 ? { kind: 'coord', data: { x: [-7, 7], y: [-6, 6], curves: [{ hyp: [a, b] }], pts: [{ x: -c, y: 0, l: 'F₁' }, { x: c, y: 0, l: 'F₂' }] } } : null;
    if (Math.random() < 0.5) return mc(`Tiêu cự của hypebol $(H): ${E}$ là`, 2 * c, [2 * a, rad(4 * Math.abs(a * a - b * b)), c, 2 * b], `Hypebol có $c = \\sqrt{a^2 + b^2} = \\sqrt{${a * a} + ${b * b}} = ${c}$. Tiêu cự $2c = ${2 * c}$.`, fig);
    return mc(`Hypebol $(H): ${E}$ có các tiêu điểm là`, `F_1(${-c}; 0), F_2(${c}; 0)`, [`F_1(${-a}; 0), F_2(${a}; 0)`, `F_1(0; ${-c}), F_2(0; ${c})`, a !== b ? `F_1(${-Math.abs(a * a - b * b)}; 0), F_2(${Math.abs(a * a - b * b)}; 0)` : `F_1(${-b}; 0), F_2(${b}; 0)`],
      `$c = \\sqrt{a^2 + b^2} = ${c}$ nên $F_1(${-c}; 0)$, $F_2(${c}; 0)$.`, fig);
  }
  if (Math.random() < 0.5) {
    const k = pick([2, 4, 6, 8, 12, 16, 3, 5, 10]), F = fr(k, 4), fig = k <= 8 ? { kind: 'coord', data: { x: [-2, 6], y: [-5, 5], curves: [{ par: [k / 2] }, { vl: -k / 4 }], pts: [{ x: k / 4, y: 0, l: 'F' }] } } : null;
    if (Math.random() < 0.5) return mc(`Tiêu điểm của parabol $(P): y^2 = ${k}x$ là`, `F(${F}; 0)`, [`F(${fr(k, 2)}; 0)`, `F(${k}; 0)`, `F(${fr(-k, 4)}; 0)`, `F(0; ${F})`],
      `$y^2 = 2px$ với $2p = ${k}$ nên $p = ${fr(k, 2)}$. Tiêu điểm $F(\\frac{p}{2}; 0) = F(${F}; 0)$.`, fig);
    return mc(`Đường chuẩn của parabol $(P): y^2 = ${k}x$ là`, `x = ${fr(-k, 4)}`, [`x = ${F}`, `x = ${fr(-k, 2)}`, `y = ${fr(-k, 4)}`, `x = ${-k}`], `$2p = ${k}$, $p = ${fr(k, 2)}$. Đường chuẩn $\\Delta: x = -\\frac{p}{2} = ${fr(-k, 4)}$.`, fig);
  }
  const [a, b, c] = pick([[5, 4, 3], [5, 3, 4], [13, 12, 5], [10, 8, 6], [10, 6, 8], [17, 15, 8]]), E = (A, B) => `\\frac{x^2}{${A}} + \\frac{y^2}{${B}} = 1`;
  return mc(`Phương trình chính tắc của elip có độ dài trục lớn bằng $${2 * a}$ và tiêu cự bằng $${2 * c}$ là`, E(a * a, b * b), [E(b * b, a * a), E(a * a, a * a + c * c), E(4 * a * a, 4 * b * b), E(a * a, c * c)],
    `$2a = ${2 * a} \\Rightarrow a = ${a}$; $2c = ${2 * c} \\Rightarrow c = ${c}$; $b^2 = a^2 - c^2 = ${b * b}$. Vậy $(E): ${E(a * a, b * b)}$.`);
}

/* ===================== CHƯƠNG VIII. ĐẠI SỐ TỔ HỢP ===================== */
// Bài 23. Quy tắc đếm
function quytac(lv) {
  if (lv === 1) {
    const m = ri(3, 9), n = ri(3, 9), [A, B, X] = pick([['áo sơ mi', 'áo phông', 'một chiếc áo'], ['cuốn sách Toán', 'cuốn sách Văn', 'một cuốn sách'], ['món mặn', 'món chay', 'một món ăn']]);
    return mc(`Có ${m} ${A} và ${n} ${B} (đều khác nhau). Hỏi có bao nhiêu cách chọn ${X}?`, m + n, [m * n, m + n - 1, 2 * (m + n)], `Chọn ${A}: ${m} cách; hoặc chọn ${B}: ${n} cách. Theo quy tắc cộng có $${m} + ${n} = ${m + n}$ cách.`, null, (v) => `${v} cách`);
  }
  if (lv === 2) {
    const m = ri(2, 6), n = ri(2, 6);
    if (Math.random() < 0.5) {
      const k = ri(2, 4);
      return mc(`Bạn An có ${m} chiếc áo, ${n} chiếc quần và ${k} đôi giày. Hỏi An có bao nhiêu cách chọn một bộ gồm 1 áo, 1 quần và 1 đôi giày?`, m * n * k, [m + n + k, m * n + k, m * n], `Theo quy tắc nhân: $${m} \\cdot ${n} \\cdot ${k} = ${m * n * k}$ cách.`, null, (v) => `${v} cách`);
    }
    return mc(`Từ thành phố A đến thành phố B có ${m} con đường, từ B đến C có ${n} con đường. Có bao nhiêu cách đi từ A đến C rồi quay về A, mỗi lần đều đi qua B, đường về khác hoàn toàn đường đi?`, m * n * (m - 1) * (n - 1),
      [(m * n) ** 2, m * n, 2 * m * n, m * n * (m - 1)], `Lượt đi: $${m} \\cdot ${n} = ${m * n}$ cách. Lượt về không dùng lại con đường đã đi: $${m - 1} \\cdot ${n - 1} = ${(m - 1) * (n - 1)}$ cách. Tổng: $${m * n} \\cdot ${(m - 1) * (n - 1)} = ${m * n * (m - 1) * (n - 1)}$ cách.`, null, (v) => `${v} cách`);
  }
  const n = ri(4, 7), zero = Math.random() < 0.5, digits = zero ? range(0, n - 1) : range(1, n);
  const ans = zero ? (n - 1) * (n - 1) * (n - 2) : n * (n - 1) * (n - 2);
  return mc(`Từ các chữ số $${digits.join('; ')}$ lập được bao nhiêu số tự nhiên có ba chữ số đôi một khác nhau?`, ans,
    [n * (n - 1) * (n - 2) === ans ? n ** 3 : n * (n - 1) * (n - 2), zero ? (n - 1) * n * n : n ** 3, nCk(n, 3), zero ? (n - 1) ** 3 : n * n * (n - 1)],
    zero ? `Chữ số hàng trăm khác $0$: $${n - 1}$ cách; hàng chục: $${n - 1}$ cách (khác chữ số hàng trăm, được dùng $0$); hàng đơn vị: $${n - 2}$ cách. Có $${n - 1} \\cdot ${n - 1} \\cdot ${n - 2} = ${ans}$ số.`
      : `Hàng trăm: $${n}$ cách, hàng chục: $${n - 1}$ cách, hàng đơn vị: $${n - 2}$ cách. Có $${n} \\cdot ${n - 1} \\cdot ${n - 2} = ${ans}$ số.`);
}

// Bài 24. Hoán vị, chỉnh hợp và tổ hợp
function hvchth(lv) {
  if (lv === 1) {
    const k = ri(0, 2), n = ri(4, 9), r = ri(2, Math.min(4, n - 1));
    if (k === 0) return mc(`Giá trị của $P_{${n - 2}}$ bằng`, fact(n - 2), [n - 2, fact(n - 3), (n - 2) ** 2, fact(n - 1)], `$P_{${n - 2}} = ${n - 2}! = ${range(1, n - 2).join(' \\cdot ')} = ${fact(n - 2)}$.`);
    if (k === 1) return mc(`Giá trị của $A_{${n}}^{${r}}$ bằng`, nAk(n, r), [nCk(n, r), n * r, n ** r], `$A_{${n}}^{${r}} = \\frac{${n}!}{(${n} - ${r})!} = ${range(n - r + 1, n).reverse().join(' \\cdot ')} = ${nAk(n, r)}$.`);
    return mc(`Giá trị của $C_{${n}}^{${r}}$ bằng`, nCk(n, r), [nAk(n, r), n * r, nCk(n, r - 1) === nCk(n, r) ? nCk(n, r) + n : nCk(n, r - 1)], `$C_{${n}}^{${r}} = \\frac{${n}!}{${r}! \\cdot (${n} - ${r})!} = \\frac{A_{${n}}^{${r}}}{${r}!} = \\frac{${nAk(n, r)}}{${fact(r)}} = ${nCk(n, r)}$.`);
  }
  if (lv === 2) {
    const n = ri(5, 12), k = ri(2, 3), t = ri(0, 2);
    if (t === 0) return mc(`Có bao nhiêu cách xếp ${n - 3} học sinh thành một hàng dọc?`, fact(n - 3), [n - 3, nAk(n - 3, 2), (n - 3) ** 2], `Mỗi cách xếp là một hoán vị của ${n - 3} học sinh: $P_{${n - 3}} = ${n - 3}! = ${fact(n - 3)}$.`, null, (v) => `${v} cách`);
    if (t === 1) return mc(`Một lớp có ${n + 20} học sinh. Có bao nhiêu cách chọn ${k === 2 ? '1 lớp trưởng và 1 lớp phó' : '1 lớp trưởng, 1 lớp phó và 1 bí thư'} (mỗi bạn giữ nhiều nhất một chức vụ)?`, nAk(n + 20, k),
      [nCk(n + 20, k), (n + 20) ** k, (n + 20) * k], `Chọn ${k} bạn có thứ tự (mỗi vị trí là một chức vụ khác nhau): $A_{${n + 20}}^{${k}} = ${nAk(n + 20, k)}$.`, null, (v) => `${v} cách`);
    return mc(`Có bao nhiêu cách chọn ${k} bạn từ một nhóm ${n} bạn để đi trực nhật?`, nCk(n, k), [nAk(n, k), n * k, n ** k], `Chọn ${k} bạn không phân biệt thứ tự: $C_{${n}}^{${k}} = ${nCk(n, k)}$.`, null, (v) => `${v} cách`);
  }
  const b = ri(4, 8), g = ri(3, 7);
  if (Math.random() < 0.5) {
    const x = ri(1, 3), y = ri(1, 2);
    return mc(`Một nhóm có ${b} nam và ${g} nữ. Có bao nhiêu cách chọn ra ${x} nam và ${y} nữ?`, nCk(b, x) * nCk(g, y), [nCk(b, x) + nCk(g, y), nCk(b + g, x + y), nAk(b, x) * nAk(g, y)],
      `Chọn ${x} nam: $C_{${b}}^{${x}} = ${nCk(b, x)}$ cách; chọn ${y} nữ: $C_{${g}}^{${y}} = ${nCk(g, y)}$ cách. Quy tắc nhân: $${nCk(b, x)} \\cdot ${nCk(g, y)} = ${nCk(b, x) * nCk(g, y)}$ cách.`, null, (v) => `${v} cách`);
  }
  const k = 3;
  return mc(`Một nhóm có ${b} nam và ${g} nữ. Có bao nhiêu cách chọn ${k} người trong đó có ít nhất 1 nữ?`, nCk(b + g, k) - nCk(b, k), [nCk(b + g, k), g * nCk(b + g - 1, k - 1), nCk(g, 1) * nCk(b, 2)],
    `Chọn tuỳ ý: $C_{${b + g}}^{${k}} = ${nCk(b + g, k)}$; chọn toàn nam: $C_{${b}}^{${k}} = ${nCk(b, k)}$. Số cách có ít nhất 1 nữ: $${nCk(b + g, k)} - ${nCk(b, k)} = ${nCk(b + g, k) - nCk(b, k)}$.`, null, (v) => `${v} cách`);
}

// Bài 25. Nhị thức Newton
function newton(lv) {
  const n = pick([4, 5]);
  if (lv === 1) {
    const c = nz(-3, 3), k = ri(1, n - 1), v = nCk(n, k) * c ** (n - k);
    return mc(`Hệ số của $x^{${k}}$ trong khai triển $(x ${c < 0 ? '-' : '+'} ${Math.abs(c)})^{${n}}$ là`, v, [nCk(n, k), nCk(n, k) * c ** k === v ? -v : nCk(n, k) * c ** k, c ** (n - k), -v],
      `Số hạng chứa $x^{${k}}$: $C_{${n}}^{${k}} x^{${k}} \\cdot ${p(c)}^{${n - k}}$. Hệ số: $${nCk(n, k)} \\cdot ${p(c ** (n - k))} = ${v}$.`);
  }
  if (lv === 2) {
    const a = nz(-3, 3), b = nz(-3, 3), k = ri(1, n - 1), v = nCk(n, k) * a ** k * b ** (n - k);
    if (Math.abs(a) === 1 && Math.abs(b) === 1) throw new Error('lại');
    return mc(`Hệ số của $x^{${k}}$ trong khai triển $(${poly([a, b])})^{${n}}$ là`, v, [nCk(n, k) * a ** (n - k) * b ** k, nCk(n, k) * a * b, a ** k * b ** (n - k), -v],
      `Số hạng tổng quát $C_{${n}}^{i} (${a}x)^{i} \\cdot ${p(b)}^{${n} - i}$. Với $i = ${k}$: hệ số $C_{${n}}^{${k}} \\cdot ${p(a)}^{${k}} \\cdot ${p(b)}^{${n - k}} = ${v}$.`);
  }
  if (Math.random() < 0.5) {
    const a = nz(-3, 3), b = nz(-3, 3);
    return mc(`Tổng các hệ số trong khai triển $(${poly([a, b])})^{${n}}$ là`, (a + b) ** n, [(a - b) ** n, 2 ** n, (Math.abs(a) + Math.abs(b)) ** n === (a + b) ** n ? (a + b) ** n + 1 : (Math.abs(a) + Math.abs(b)) ** n],
      `Tổng các hệ số bằng giá trị của đa thức tại $x = 1$: $(${a} + ${p(b)})^{${n}} = ${(a + b) ** n}$.`);
  }
  const c = nz(-3, 3);
  return mc(`Số hạng không chứa $x$ trong khai triển $\\left(x + \\frac{${c}}{x}\\right)^{4}$ là`, 6 * c * c, [4 * c * c, 6 * c, c ** 4, 4 * c ** 3],
    `Số hạng tổng quát $C_4^k x^k \\left(\\frac{${c}}{x}\\right)^{4 - k} = C_4^k \\cdot ${p(c)}^{4 - k} x^{2k - 4}$. Không chứa $x$ khi $k = 2$: $C_4^2 \\cdot ${p(c)}^2 = ${6 * c * c}$.`);
}

/* ===================== CHƯƠNG IX. TÍNH XÁC SUẤT THEO ĐỊNH NGHĨA CỔ ĐIỂN ===================== */
// Bài 26–27. Biến cố và định nghĩa cổ điển của xác suất
function xacsuat(lv) {
  if (lv === 1) {
    const E = pick([['số chấm chẵn', [2, 4, 6]], ['số chấm lẻ', [1, 3, 5]], ['số chấm chia hết cho 3', [3, 6]], ['số chấm là số nguyên tố', [2, 3, 5]], ['số chấm lớn hơn 4', [5, 6]], ['số chấm không nhỏ hơn 3', [3, 4, 5, 6]], ['số chấm nhỏ hơn 3', [1, 2]]]);
    const k = E[1].length;
    return mc(`Gieo một con xúc xắc cân đối, đồng chất một lần. Xác suất để xuất hiện mặt có ${E[0]} là`, fr(k, 6), [fr(6 - k, 6), fr(1, 6), fr(k, 5), fr(k + 1, 6)],
      `$n(\\Omega) = 6$. Biến cố có các kết quả thuận lợi: $\\{${E[1].join('; ')}\\}$, $n(A) = ${k}$. $P(A) = \\frac{${k}}{6} = ${fr(k, 6)}$.`);
  }
  if (lv === 2) {
    if (Math.random() < 0.5) {
      const s = ri(3, 11), cnt = 6 - Math.abs(7 - s);
      return mc(`Gieo hai con xúc xắc cân đối, đồng chất. Xác suất để tổng số chấm trên hai mặt bằng $${s}$ là`, fr(cnt, 36), [fr(cnt, 12), fr(cnt + 1, 36), fr(1, 6), fr(cnt, 18)],
        `$n(\\Omega) = 6 \\cdot 6 = 36$. Các cặp có tổng $${s}$: ${range(1, 6).filter((i) => s - i >= 1 && s - i <= 6).map((i) => `$(${i}; ${s - i})$`).join(', ')}, gồm $${cnt}$ kết quả. $P = ${fr(cnt, 36)}$.`);
    }
    const n = ri(2, 4), k = ri(0, 1);
    if (k === 0) return mc(`Gieo ${n} đồng xu cân đối. Xác suất để có ít nhất một đồng xu xuất hiện mặt ngửa là`, fr(2 ** n - 1, 2 ** n), [fr(1, 2 ** n), fr(1, 2), fr(n, 2 ** n), fr(2 ** n - 1, 2 ** (n + 1))],
      `$n(\\Omega) = 2^{${n}} = ${2 ** n}$. Biến cố đối "không có mặt ngửa nào" chỉ có 1 kết quả. $P = 1 - \\frac{1}{${2 ** n}} = ${fr(2 ** n - 1, 2 ** n)}$.`);
    return mc(`Gieo ${n} đồng xu cân đối. Xác suất để tất cả đều xuất hiện mặt sấp là`, fr(1, 2 ** n), [fr(1, 2 * n), fr(1, 2), fr(2 ** n - 1, 2 ** n), fr(1, n)], `$n(\\Omega) = 2^{${n}} = ${2 ** n}$, chỉ có 1 kết quả thuận lợi nên $P = ${fr(1, 2 ** n)}$.`);
  }
  const r = ri(3, 7), b = ri(3, 7), N = r + b, tot = nCk(N, 2), k = ri(0, 2);
  const intro = `Một hộp có ${r} quả cầu đỏ và ${b} quả cầu xanh (cùng kích thước). Lấy ngẫu nhiên đồng thời 2 quả.`;
  if (k === 0) return mc(`${intro} Xác suất để lấy được 2 quả cùng màu là`, fr(nCk(r, 2) + nCk(b, 2), tot), [fr(r * b, tot), fr(nCk(r, 2), tot), fr(1, 2), fr(nCk(r, 2) + nCk(b, 2), N * N)],
    `$n(\\Omega) = C_{${N}}^2 = ${tot}$. Cùng màu: $C_{${r}}^2 + C_{${b}}^2 = ${nCk(r, 2)} + ${nCk(b, 2)} = ${nCk(r, 2) + nCk(b, 2)}$. $P = ${fr(nCk(r, 2) + nCk(b, 2), tot)}$.`);
  if (k === 1) return mc(`${intro} Xác suất để lấy được 2 quả khác màu là`, fr(r * b, tot), [fr(nCk(r, 2) + nCk(b, 2), tot), fr(r * b, N * N), fr(2 * r * b, tot * 2 + 1), fr(r + b, tot)],
    `$n(\\Omega) = C_{${N}}^2 = ${tot}$. Khác màu: $${r} \\cdot ${b} = ${r * b}$ cách. $P = ${fr(r * b, tot)}$.`);
  return mc(`${intro} Xác suất để lấy được ít nhất 1 quả đỏ là`, fr(tot - nCk(b, 2), tot), [fr(nCk(b, 2), tot), fr(r * b, tot), fr(nCk(r, 2), tot), fr(r, N)],
    `$n(\\Omega) = ${tot}$. Biến cố đối "cả 2 quả xanh" có $C_{${b}}^2 = ${nCk(b, 2)}$ kết quả. $P = 1 - \\frac{${nCk(b, 2)}}{${tot}} = ${fr(tot - nCk(b, 2), tot)}$.`);
}

/* ---------------- danh mục Toán 10 theo mục lục SGK ---------------- */
export const CHAPTERS10 = { I: 'Mệnh đề và tập hợp', II: 'Bất phương trình và hệ bất phương trình bậc nhất hai ẩn', III: 'Hệ thức lượng trong tam giác', IV: 'Vectơ',
  V: 'Các số đặc trưng của mẫu số liệu không ghép nhóm', VI: 'Hàm số, đồ thị và ứng dụng', VII: 'Phương pháp toạ độ trong mặt phẳng', VIII: 'Đại số tổ hợp', IX: 'Tính xác suất theo định nghĩa cổ điển' };
export const SKILLS10 = [
  { code: '10-MENHDE', ch: 'I', bai: 'Bài 1', icon: '💬', name: 'Mệnh đề', gen: menhde },
  { code: '10-TAPHOP', ch: 'I', bai: 'Bài 2', icon: '🧺', name: 'Tập hợp và các phép toán trên tập hợp', gen: taphop },
  { code: '10-BPT2AN', ch: 'II', bai: 'Bài 3', icon: '🗺️', name: 'Bất phương trình bậc nhất hai ẩn', gen: bpt2an },
  { code: '10-HEBPT', ch: 'II', bai: 'Bài 4', icon: '🔷', name: 'Hệ bất phương trình bậc nhất hai ẩn', gen: hebpt },
  { code: '10-GTLG', ch: 'III', bai: 'Bài 5', icon: '📐', name: 'Giá trị lượng giác của góc từ 0° đến 180°', gen: gtlg },
  { code: '10-HETHUC', ch: 'III', bai: 'Bài 6', icon: '🔺', name: 'Hệ thức lượng trong tam giác', gen: hethuc },
  { code: '10-VECTO', ch: 'IV', bai: 'Bài 7', icon: '➡️', name: 'Các khái niệm mở đầu về vectơ', gen: vecto },
  { code: '10-TONGHIEU', ch: 'IV', bai: 'Bài 8', icon: '➕', name: 'Tổng và hiệu của hai vectơ', gen: tonghieu },
  { code: '10-TICHSO', ch: 'IV', bai: 'Bài 9', icon: '✖️', name: 'Tích của một vectơ với một số', gen: tichso },
  { code: '10-TOADOVT', ch: 'IV', bai: 'Bài 10', icon: '📍', name: 'Vectơ trong mặt phẳng toạ độ', gen: toadovt },
  { code: '10-VOHUONG', ch: 'IV', bai: 'Bài 11', icon: '⊙', name: 'Tích vô hướng của hai vectơ', gen: vohuong },
  { code: '10-SAISO', ch: 'V', bai: 'Bài 12', icon: '🎯', name: 'Số gần đúng và sai số', gen: saiso },
  { code: '10-TRUNGTAM', ch: 'V', bai: 'Bài 13', icon: '📊', name: 'Số đặc trưng đo xu thế trung tâm', gen: trungtam },
  { code: '10-PHANTAN', ch: 'V', bai: 'Bài 14', icon: '📏', name: 'Số đặc trưng đo độ phân tán', gen: phantan },
  { code: '10-HAMSO', ch: 'VI', bai: 'Bài 15', icon: '🔢', name: 'Hàm số', gen: hamso },
  { code: '10-HSB2', ch: 'VI', bai: 'Bài 16', icon: '🎢', name: 'Hàm số bậc hai', gen: hsb2 },
  { code: '10-DAUTAMTHUC', ch: 'VI', bai: 'Bài 17', icon: '±', name: 'Dấu của tam thức bậc hai', gen: dautamthuc },
  { code: '10-PTQUYVE', ch: 'VI', bai: 'Bài 18', icon: '√', name: 'Phương trình quy về phương trình bậc hai', gen: ptquyve },
  { code: '10-PTDT', ch: 'VII', bai: 'Bài 19', icon: '📈', name: 'Phương trình đường thẳng', gen: ptdt },
  { code: '10-VITRIDT', ch: 'VII', bai: 'Bài 20', icon: '✂️', name: 'Vị trí tương đối, góc và khoảng cách', gen: vitridt },
  { code: '10-DUONGTRON', ch: 'VII', bai: 'Bài 21', icon: '⭕', name: 'Đường tròn trong mặt phẳng toạ độ', gen: duongtron },
  { code: '10-CONIC', ch: 'VII', bai: 'Bài 22', icon: '🥚', name: 'Ba đường conic', gen: conic },
  { code: '10-QUYTAC', ch: 'VIII', bai: 'Bài 23', icon: '🧮', name: 'Quy tắc đếm', gen: quytac },
  { code: '10-HVCHTH', ch: 'VIII', bai: 'Bài 24', icon: '🔀', name: 'Hoán vị, chỉnh hợp và tổ hợp', gen: hvchth },
  { code: '10-NEWTON', ch: 'VIII', bai: 'Bài 25', icon: '🍎', name: 'Nhị thức Newton', gen: newton },
  { code: '10-XACSUAT', ch: 'IX', bai: 'Bài 26–27', icon: '🎲', name: 'Xác suất theo định nghĩa cổ điển', gen: xacsuat },
].map((s) => ({ ...s, grade: 10 }));
