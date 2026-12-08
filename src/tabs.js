/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const list = Array.isArray(tasks) ? tasks : [];
  const key = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const selected = key === 'active' || key === 'done' ? key : 'all';
  const done = list.filter(t => t.done === true).length;
  const tabs = [
    { key: 'all', label: 'Tất cả', count: list.length },
    { key: 'active', label: 'Đang làm', count: list.length - done },
    { key: 'done', label: 'Đã xong', count: done },
  ];
  return tabs
    .map(t => {
      const text = `${t.label} (${t.count})`;
      return t.key === selected ? `[${text}]` : text;
    })
    .join(' · ');
}
module.exports = { renderTabs };
