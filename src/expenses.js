const { readData } = require('./store');
const { today, formatDate } = require('./dates');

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

module.exports = { numberText, money, monthData, listExpenses, totalExpenses };
