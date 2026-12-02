// Kiểm tra sáu màn thiết kế và tokens.css. Chạy: node docs/design/check-screens.mjs
import { readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const SCREENS = {
  'chuyen-di.html': ['co-trip', 'chua-co-trip'],
  'toi.html': ['chua-co-tai-khoan-nhan-tien', 'da-co-tai-khoan-nhan-tien', 'xem-lai-truoc-khi-luu'],
  'dang-kiem-tra.html': ['thanh-vien-vong-1', 'chu-trip-co-bao-thieu', 'chu-trip-vong-3'],
  'bao-thieu.html': ['form-trong', 'form-da-dien', 'chu-trip-xu-ly', 'nguoi-bao-thay-ket-qua'],
  'ket-toan.html': ['nguoi-tra', 'nguoi-nhan', 'chua-co-tai-khoan', 'da-quyet-toan'],
  'trang-nghia-vu.html': ['phai-tra', 'duoc-nhan', 'da-tra', 'tu-xac-nhan', 'link-het-han'],
};
const STANDALONE = 'trang-nghia-vu.html';
const errors = [];
const fail = (file, msg) => errors.push(`${file}: ${msg}`);
const failed = new Set();

function section(html, name) {
  const m = html.match(new RegExp(`<section\\b[^>]*data-state="${name}"[^>]*>([\\s\\S]*?)</section>`));
  return m ? m[1] : null;
}

for (const [file, states] of Object.entries(SCREENS)) {
  const path = join(here, 'screens', file);
  const before = errors.length;
  // 1. tồn tại, lang, viewport
  if (!existsSync(path)) { fail(file, 'file không tồn tại'); failed.add(file); continue; }
  const html = readFileSync(path, 'utf8');
  if (!/<html[^>]*\blang="vi"/.test(html)) fail(file, 'thiếu <html lang="vi">');
  if (!/<meta\s+name="viewport"/.test(html)) fail(file, 'thiếu <meta name="viewport"');

  // 2. không tài nguyên ngoài, không JS
  if (/<script/i.test(html)) fail(file, 'có <script');
  if (/https?:\/\//i.test(html)) fail(file, 'có http:// hoặc https://');
  if (/(?:href|src|action)\s*=\s*["']\/\//i.test(html)) fail(file, 'có URL giao thức tương đối //');
  if (/@import/i.test(html)) fail(file, 'có @import');
  for (const m of html.matchAll(/url\(\s*(['"]?)([^)'"]*)\1\s*\)/gi)) {
    const u = m[2].trim();
    if (!u.startsWith('data:') && !u.startsWith('#')) fail(file, `url(${u}) trỏ ra ngoài`);
  }
  if (/<[a-z][^>]*\son[a-z]+\s*=/i.test(html)) fail(file, 'có thuộc tính on*=');

  // 3. data-state
  for (const s of states) {
    const body = section(html, s);
    if (body === null) fail(file, `thiếu <section data-state="${s}">`);
    else {
      const text = body.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (!/<h[1-3][\s>]/.test(body)) fail(file, `data-state="${s}" thiếu tiêu đề`);
      if (text.length < 60) fail(file, `data-state="${s}" gần như trống (${text.length} ký tự chữ)`);
    }
  }

  // 4. thanh dưới
  if (file !== STANDALONE) {
    const nav = html.match(/<nav\b[^>]*\bdata-bottom-nav\b[^>]*>([\s\S]*?)<\/nav>/);
    if (!nav) fail(file, 'thiếu <nav data-bottom-nav>');
    else {
      if (!nav[1].includes('Chuyến đi')) fail(file, 'nav thiếu "Chuyến đi"');
      if (!nav[1].includes('Tôi')) fail(file, 'nav thiếu "Tôi"');
      if (!nav[1].includes('+')) fail(file, 'nav thiếu nút +');
      if (nav[1].includes('Sổ')) fail(file, 'nav có "Sổ"');
      if (nav[1].includes('Thống kê')) fail(file, 'nav có "Thống kê"');
    }
  }

  // 5. câu chữ riêng tư
  if (html.includes('không rời máy')) fail(file, 'chứa "không rời máy"');

  // 6. trang nghĩa vụ
  if (file === STANDALONE) {
    for (const tag of ['<link', '<button', '<form', '<input']) {
      if (html.toLowerCase().includes(tag)) fail(file, `có ${tag}`);
    }
    if (!html.includes('<meta name="robots" content="noindex, nofollow">')) fail(file, 'thiếu meta robots noindex, nofollow');
    if (!html.includes('<meta name="referrer" content="no-referrer">')) fail(file, 'thiếu meta referrer no-referrer');
    if (!/<title>Dán<\/title>/.test(html)) fail(file, '<title> phải đúng là "Dán"');
    if (/og:/i.test(html)) fail(file, 'có og:');
    const size = statSync(path).size;
    if (size >= 200000) fail(file, `dung lượng ${size} byte, cần dưới 200000`);
    const paid = section(html, 'da-tra');
    if (paid !== null && paid.includes('Số tài khoản')) fail(file, 'da-tra có "Số tài khoản"');
  }

  // 7. đang kiểm tra: chỉ xem
  if (file === 'dang-kiem-tra.html') {
    const s = section(html, 'thanh-vien-vong-1');
    if (s !== null) {
      for (const w of ['Sửa', 'Xoá', 'Thêm khoản']) {
        if (s.includes(w)) fail(file, `thanh-vien-vong-1 có "${w}"`);
      }
    }
  }

  // 8. báo thiếu: nút gửi bị vô hiệu
  if (file === 'bao-thieu.html') {
    const s = section(html, 'form-trong');
    if (s !== null) {
      const buttons = [...s.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)];
      const send = buttons.filter((b) => b[2].includes('Gửi'));
      if (send.length === 0) fail(file, 'form-trong không có nút Gửi');
      for (const b of send) {
        if (!/\bdisabled\b/.test(b[1])) fail(file, 'form-trong: nút Gửi không có disabled');
      }
    }
  }
  if (errors.length > before) failed.add(file);
}

// 9. tokens.css
const tokensPath = join(here, 'tokens.css');
const tokenErrors = errors.length;
if (!existsSync(tokensPath)) fail('tokens.css', 'file không tồn tại');
else {
  const css = readFileSync(tokensPath, 'utf8');
  const want = { paper: '#f5f3ed', ink: '#242d29', muted: '#657067', green: '#2e694e', mint: '#e6eee5', line: '#dedfd5', white: '#fffefa' };
  for (const [k, v] of Object.entries(want)) {
    const m = css.match(new RegExp(`--${k}\\s*:\\s*([^;]+);`));
    if (!m) fail('tokens.css', `thiếu --${k}`);
    else if (m[1].trim().toLowerCase() !== v) fail('tokens.css', `--${k} là ${m[1].trim()}, cần ${v}`);
  }
  for (const k of ['warning', 'warning-bg', 'danger', 'highlight', 'radius', 'space-1', 'space-2', 'space-3', 'space-4', 'space-5', 'space-6']) {
    if (!new RegExp(`--${k}\\s*:`).test(css)) fail('tokens.css', `thiếu --${k}`);
  }
}

if (errors.length) {
  for (const e of errors) console.error('LỖI ' + e);
  const ok = Object.keys(SCREENS).length - failed.size;
  console.error(`${ok} màn đạt, ${errors.length} lỗi`);
  process.exit(1);
}
console.log(`${Object.keys(SCREENS).length} màn đạt`);
