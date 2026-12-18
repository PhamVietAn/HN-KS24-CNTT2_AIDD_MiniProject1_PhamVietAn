const { readData, writeData } = require('./store');
const { today, formatDate, isDate, daysBetween, addDays } = require('./dates');

function numberText(amount) {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function money(amount) {
  return `${numberText(amount)} đ`;
}

function failure(message) {
  return { code: 1, errors: [message] };
}

function monthData(month = today().slice(0, 7)) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
    return failure(`Tháng không hợp lệ: ${month}`);
  }
  return {
    month,
    categories: readData('categories'),
    transactions: readData('transactions').filter(item => item.date.slice(0, 7) === month),
  };
}

function listExpenses(args) {
  const data = monthData(args[0]);
  if (data.errors) return data;
  const { month, categories, transactions } = data;
  if (!transactions.length) {
    const [year, monthNumber] = month.split('-');
    return { code: 0, lines: [`Tháng ${monthNumber}/${year} chưa có khoản chi nào`] };
  }
  transactions.sort((a, b) => a.date.localeCompare(b.date) || a.code.localeCompare(b.code));
  const lines = transactions.map(item => {
    const category = categories.find(category => category.code === item.category);
    return `${item.code} | ${formatDate(item.date).slice(0, 5)} | ${category.name} | ${money(item.amount)} | ${item.note || '-'}`;
  });
  const total = transactions.reduce((sum, item) => sum + item.amount, 0);
  lines.push(`Tổng: ${money(total)} (${transactions.length} khoản)`);
  return { code: 0, lines };
}

function totalExpenses(args) {
  const data = monthData(args[0]);
  if (data.errors) return data;
  const { categories, transactions } = data;
  const lines = categories.map(category => {
    const spent = transactions.filter(item => item.category === category.code)
      .reduce((sum, item) => sum + item.amount, 0);
    const percent = Math.round(spent / category.limit * 100);
    const warning = spent > category.limit ? ' vượt hạn mức' : '';
    return `${category.name}: ${numberText(spent)} / ${money(category.limit)} (${percent}%)${warning}`;
  });
  const total = transactions.reduce((sum, item) => sum + item.amount, 0);
  lines.push(`Tổng: ${money(total)}`);
  return { code: 0, lines };
}

function addExpense(args) {
  if (args.length < 3) {
    return failure('Cách dùng: node src/app.js add <ngày> <số tiền> <mã danh mục> [ghi chú]');
  }
  const [date, amountText, categoryInput, ...note] = args;
  if (!isDate(date)) return failure(`Ngày không hợp lệ: ${date}`);
  if (date > today()) {
    return failure(`Không ghi khoản chi cho ngày sau hôm nay: ${formatDate(date)}`);
  }
  if (!/^\d+$/.test(amountText) || Number(amountText) <= 0) {
    return failure(`Số tiền không hợp lệ: ${amountText}`);
  }
  const categoryCode = categoryInput.trim();
  const category = readData('categories').find(item => item.code.toLowerCase() === categoryCode.toLowerCase());
  if (!category) return failure(`Không có danh mục ${categoryCode}`);
  const transactions = readData('transactions');
  const nextNumber = transactions.reduce((max, item) => Math.max(max, Number(item.code.slice(2))), 0) + 1;
  const code = `GD${String(nextNumber).padStart(3, '0')}`;
  const amount = Number(amountText);
  transactions.push({ code, date, amount, category: category.code, note: note.join(' ') });
  writeData('transactions', transactions);
  return { code: 0, lines: [`Đã thêm ${code}: ${formatDate(date)}, ${category.name}, ${money(amount)}`] };
}

function deleteExpense(args) {
  if (!args.length) return failure('Cách dùng: node src/app.js delete <mã khoản chi>');
  const input = args[0].trim();
  const transactions = readData('transactions');
  const transaction = transactions.find(item => item.code.toLowerCase() === input.toLowerCase());
  if (!transaction) return failure(`Không có khoản chi ${input}`);
  const month = transaction.date.slice(0, 7);
  if (month !== today().slice(0, 7)) {
    const [year, monthNumber] = month.split('-');
    return failure(`Không xóa được ${transaction.code}: khoản chi tháng ${monthNumber}/${year} đã chốt`);
  }
  writeData('transactions', transactions.filter(item => item.code !== transaction.code));
  return { code: 0, lines: [`Đã xóa ${transaction.code}`] };
}

function dailyBudget(args) {
  if (args.length > 1 || (args.length === 1 && !args[0].trim())) {
    return failure('Cách dùng: node src/app.js daily [mã danh mục]');
  }
  const currentDay = today();
  const { categories, transactions } = monthData(currentDay.slice(0, 7));
  const input = args[0]?.trim();
  const category = input && categories.find(item => item.code.toLowerCase() === input.toLowerCase());
  if (input && !category) return failure(`Không có danh mục ${input}`);
  const limit = category ? category.limit : categories.reduce((sum, item) => sum + item.limit, 0);
  const spent = transactions.filter(item => !category || item.category === category.code)
    .reduce((sum, item) => sum + item.amount, 0);
  const remaining = limit - spent;
  // Lùi một ngày từ đầu tháng sau; dùng ngày UTC để tính đúng cả tháng nhuận.
  const nextMonth = new Date(`${currentDay.slice(0, 7)}-01T00:00:00Z`);
  nextMonth.setUTCMonth(nextMonth.getUTCMonth() + 1);
  const lastDay = addDays(nextMonth.toISOString().slice(0, 10), -1);
  const days = daysBetween(currentDay, lastDay) + 1;
  const perDay = remaining < 0 ? 0 : Math.round(remaining / days / 1000) * 1000;
  const balance = remaining < 0 ? `vượt ${money(-remaining)}` : `còn ${money(remaining)}`;
  const name = category ? category.name : 'Cả tháng';
  return { code: 0, lines: [`${name} | ${balance} | ${days} ngày | ${money(perDay)}/ngày`] };
}

module.exports = { numberText, money, monthData, listExpenses, totalExpenses, addExpense, deleteExpense, dailyBudget };
