// gen.js — danh mục toàn bộ dạng bài Toán 10–12 theo mục lục SGK Kết nối tri thức với cuộc sống.
// Mỗi lớp nằm trong một tệp riêng (g10.js … g12.js); tiện ích dùng chung ở core.js.
// Mỗi dạng bài: { code, grade, ch (chương), bai (bài SGK), icon, name, gen(level) }.
import { shuffle } from './core.js';
import { SKILLS10, CHAPTERS10 } from './g10.js';
import { SKILLS11, CHAPTERS11 } from './g11.js';
import { SKILLS12, CHAPTERS12 } from './g12.js';

export { shuffle };
export const GRADES = [10, 11, 12];
export const SKILLS = [...SKILLS10, ...SKILLS11, ...SKILLS12];
export const CHAPTERS = { 10: CHAPTERS10, 11: CHAPTERS11, 12: CHAPTERS12 };
export const skill = (code) => SKILLS.find((s) => s.code === code) || null;

/** Mô tả ngắn từng lớp (hiện dưới các tab). */
export const GRADE_INFO = {
  10: 'Mệnh đề, tập hợp · Hệ thức lượng · Vectơ · Thống kê · Hàm số bậc hai · Toạ độ phẳng · Tổ hợp, xác suất',
  11: 'Lượng giác · Dãy số, cấp số · Quan hệ song song, vuông góc · Giới hạn · Mũ, lôgarit · Xác suất · Đạo hàm',
  12: 'Khảo sát hàm số · Vectơ, toạ độ không gian · Phân tán mẫu ghép nhóm · Nguyên hàm, tích phân · Xác suất có điều kiện',
};

/** Sinh 1 câu của bài `code` ở mức `lv` (thử lại nếu lần sinh ngẫu nhiên không đủ phương án). */
export function make(code, lv) {
  const s = skill(code);
  for (let i = 0; ; i++) {
    try { const q = s.gen(lv); q.code = code; q.lv = lv; return q; } catch (e) { if (i >= 60) throw e; }
  }
}
