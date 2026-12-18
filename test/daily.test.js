const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.join(__dirname, '..');

function withData(check, day = '2026-12-18') {
  const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'daily-test-'));
  fs.cpSync(path.join(root, 'data'), copy, { recursive: true });
  const snapshot = () => fs.readdirSync(copy).sort().map(name => fs.readFileSync(path.join(copy, name), 'utf8'));
  function run(args) {
    const before = snapshot();
    const result = spawnSync(process.execPath, [path.join(root, 'src/app.js'), ...args], {
      env: { ...process.env, APP_DATA: copy, TODAY: day }, encoding: 'utf8', timeout: 10000,
    });
    assert.ifError(result.error);
    if (args[0] === 'daily') assert.deepEqual(snapshot(), before, 'daily không được thay đổi dữ liệu');
    return { code: result.status, out: result.stdout.trimEnd(), error: result.stderr.trimEnd() };
  }
  try {
    check(run);
  } finally {
    fs.rmSync(copy, { recursive: true, force: true });
  }
}

function success(result, expected) {
  assert.deepEqual(result, { code: 0, out: expected, error: '' });
}

test('daily: tổng hạn mức và khoản chi của tháng hiện tại, chỉ đọc dữ liệu', () => {
  withData(run => success(run(['daily']), 'Cả tháng | còn 1.390.000 đ | 14 ngày | 99.000 đ/ngày'));
});

test('daily: trim mã, không phân biệt hoa thường, làm tròn gần nhất và nửa nghìn lên', () => {
  withData(run => success(run(['daily', ' AN-UONG ']), 'Ăn uống | còn 1.170.000 đ | 14 ngày | 84.000 đ/ngày'));
  withData(run => {
    assert.equal(run(['add', '2026-12-31', '1168500', 'an-uong']).code, 0);
    success(run(['daily', 'an-uong']), 'Ăn uống | còn 1.500 đ | 1 ngày | 2.000 đ/ngày');
  }, '2026-12-31');
});

test('daily: báo đúng số tiền vượt từng danh mục, gợi ý 0 đồng', () => {
  withData(run => {
    success(run(['daily', 'di-lai']), 'Đi lại | vượt 10.000 đ | 14 ngày | 0 đ/ngày');
    success(run(['daily', 'giai-tri']), 'Giải trí | vượt 30.000 đ | 14 ngày | 0 đ/ngày');
  });
});

test('daily: mã lạ giữ cách viết sau trim, lỗi không có stdout và không ghi dữ liệu', () => {
  withData(run => {
    for (const [args, error] of [
      [['daily', ' An-Vat '], 'Không có danh mục An-Vat'],
      [['daily', 'an-uong', 'khac'], 'Cách dùng: node src/app.js daily [mã danh mục]'],
      [['daily', '   '], 'Cách dùng: node src/app.js daily [mã danh mục]'],
    ]) assert.deepEqual(run(args), { code: 1, out: '', error });
  });
});

test('daily: ngày cuối tháng vẫn tính một ngày', () => {
  withData(run => success(run(['daily', 'an-uong']), 'Ăn uống | còn 1.170.000 đ | 1 ngày | 1.170.000 đ/ngày'), '2026-12-31');
});

test('daily: tháng 2 năm nhuận và năm thường có số ngày đúng', () => {
  withData(run => success(run(['daily', 'an-uong']), 'Ăn uống | còn 1.500.000 đ | 2 ngày | 750.000 đ/ngày'), '2028-02-28');
  withData(run => success(run(['daily', 'an-uong']), 'Ăn uống | còn 1.500.000 đ | 1 ngày | 1.500.000 đ/ngày'), '2027-02-28');
});

test('daily: sang tháng mới không cộng khoản chi tháng trước', () => {
  withData(run => success(run(['daily']), 'Cả tháng | còn 2.900.000 đ | 31 ngày | 94.000 đ/ngày'), '2027-01-01');
});

test('daily: chạm đúng hạn mức thì còn 0 đồng, không báo vượt', () => {
  withData(run => {
    assert.equal(run(['add', '2026-12-18', '1170000', 'an-uong']).code, 0);
    success(run(['daily', 'an-uong']), 'Ăn uống | còn 0 đ | 14 ngày | 0 đ/ngày');
  });
});

test('daily: cập nhật theo khoản thêm/xóa và được liệt kê trong cách dùng', () => {
  withData(run => {
    assert.equal(run(['add', '2026-12-18', '35000', 'an-uong']).code, 0);
    success(run(['daily', 'an-uong']), 'Ăn uống | còn 1.135.000 đ | 14 ngày | 81.000 đ/ngày');
    assert.equal(run(['delete', 'gd017']).code, 0);
    success(run(['daily', 'an-uong']), 'Ăn uống | còn 1.170.000 đ | 14 ngày | 84.000 đ/ngày');
    const result = run([]);
    assert.equal(result.code, 1);
    assert.equal(result.out, '');
    assert.match(result.error, /node src\/app\.js daily \[mã danh mục\]/);
  });
});
