/* Lưu tiến độ bằng localStorage (chỉ trên thiết bị của học sinh) */
const Store = {
  key: 'flyers-practice-v1',
  load() {
    try { return JSON.parse(localStorage.getItem(this.key)) || this.blank(); }
    catch (e) { return this.blank(); }
  },
  blank() { return { vi: true, stars: 0, streak: 0, lastDay: '', done: {}, mistakes: [] }; },
  save(d) { try { localStorage.setItem(this.key, JSON.stringify(d)); } catch (e) { /* bỏ qua nếu bị chặn */ } },
  // Gọi khi học sinh hoàn thành 1 bài: Store.complete('reading-1-a', 3)
  complete(id, stars) {
    const d = this.load(), today = new Date().toISOString().slice(0, 10);
    d.done[id] = Math.max(d.done[id] || 0, stars);
    d.stars = Object.values(d.done).reduce((a, b) => a + b, 0);
    if (d.lastDay !== today) {
      const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      d.streak = d.lastDay === y ? d.streak + 1 : 1; d.lastDay = today;
    }
    this.save(d); return d;
  }
};
