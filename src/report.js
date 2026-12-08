const { todayLocal } = require('./filters');

/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) throw new Error('Thời điểm không hợp lệ');
  const today = todayLocal(now);
  const list = Array.isArray(tasks) ? tasks : [];
  const counts = new Map();
  for (const t of list) {
    if (!t || t.done === true) continue;
    // Hạn trống (null, rỗng, không có trường due) thì không tính.
    const due = typeof t.due === 'string' ? t.due.trim() : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(due) || !(due < today)) continue;
    const name = typeof t.assignee === 'string' ? t.assignee.trim() : '';
    const key = name === '' ? 'Chưa giao' : name;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Object.fromEntries(counts);
}
module.exports = { countOverdueByAssignee };
