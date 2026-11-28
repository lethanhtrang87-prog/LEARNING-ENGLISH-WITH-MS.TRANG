/* Khung nội dung: các Part theo cấu trúc đề Flyers. Bài cụ thể sẽ nằm trong /data/*.json (giai đoạn 2–6) */
const SKILLS = {
  listening: { name: 'Listening', vn: 'Nghe', color: '#2F6FED', icon: '🎧', stage: 3,
    parts: [
      ['Part 1', 'Listen and draw lines', 'Nghe và nối tên với người/vật trong tranh'],
      ['Part 2', 'Listen and write', 'Nghe và điền từ/số còn thiếu'],
      ['Part 3', 'Listen and match', 'Nghe và nối người với hoạt động (A–H)'],
      ['Part 4', 'Listen and tick', 'Nghe và chọn tranh đúng (A, B, C)'],
      ['Part 5', 'Listen and colour / write', 'Nghe, tô màu và viết']] },
  speaking: { name: 'Speaking', vn: 'Nói', color: '#C25E00', icon: '🎤', stage: 4,
    parts: [
      ['Part 1', 'Find the differences', 'Tìm điểm khác nhau giữa hai tranh'],
      ['Part 2', 'Information exchange', 'Hỏi và đáp thông tin'],
      ['Part 3', 'Picture story', 'Kể chuyện qua 5 bức tranh'],
      ['Part 4', 'Personal questions', 'Trả lời câu hỏi về bản thân']] },
  reading: { name: 'Reading', vn: 'Đọc', color: '#1E7A40', icon: '📖', stage: 2,
    parts: [
      ['Part 1', 'Read the definitions', 'Đọc định nghĩa và chọn từ đúng'],
      ['Part 2', 'Complete the conversation', 'Hoàn thành hội thoại'],
      ['Part 3', 'Choose the words', 'Chọn từ điền vào truyện'],
      ['Part 4', 'Complete the text', 'Điền từ vào đoạn văn'],
      ['Part 5', 'Read the story', 'Đọc truyện và hoàn thành câu'],
      ['Part 6', 'Write the missing words', 'Điền từ vào đoạn văn ngắn']] },
  writing: { name: 'Writing', vn: 'Viết', color: '#7B3FC8', icon: '✏️', stage: 2,
    parts: [
      ['Part 7', 'Write a story (20+ words)', 'Viết truyện ngắn từ 20 từ dựa trên 3 tranh']] }
};
const EXTRA = [
  ['Vocabulary', 'Từ vựng theo chủ đề: flashcard, ghép từ–hình, word scramble'],
  ['Grammar', 'Ngữ pháp A2: quá khứ đơn, so sánh, câu điều kiện loại 1...'],
  ['Pronunciation', 'Phát âm: /s/ /ʃ/, /θ/ /ð/, /r/ /l/, trọng âm, shadowing']
];

/* Nhân vật mascot "Pip" – cú xanh đội kính phi công (vẽ riêng bằng SVG, không dùng nhân vật có bản quyền) */
const MASCOT = `<svg viewBox="0 0 200 220" role="img" aria-label="Pip the owl, wearing pilot goggles">
<ellipse cx="100" cy="205" rx="55" ry="8" fill="#17325C" opacity=".12"/>
<path d="M45 95C30 120 35 160 55 175L70 150Z M155 95C170 120 165 160 145 175L130 150Z" fill="#2F6FED"/>
<ellipse cx="100" cy="125" rx="62" ry="75" fill="#4C8DFF"/>
<ellipse cx="100" cy="150" rx="40" ry="48" fill="#FFF3C4"/>
<path d="M62 62L52 30L82 50ZM138 62L148 30L118 50Z" fill="#4C8DFF"/>
<rect x="52" y="68" width="96" height="14" rx="7" fill="#FF6F59"/>
<circle cx="76" cy="88" r="25" fill="#FFD84D" stroke="#17325C" stroke-width="5"/>
<circle cx="124" cy="88" r="25" fill="#FFD84D" stroke="#17325C" stroke-width="5"/>
<circle cx="76" cy="88" r="15" fill="#fff"/><circle cx="124" cy="88" r="15" fill="#fff"/>
<circle cx="79" cy="90" r="8" fill="#17325C"/><circle cx="121" cy="90" r="8" fill="#17325C"/>
<path d="M90 108L110 108L100 126Z" fill="#FF9F1C"/>
<path d="M78 196L78 210M96 198L96 212M104 198L104 212M122 196L122 210" stroke="#FF9F1C" stroke-width="6" stroke-linecap="round"/>
<path d="M150 40L190 22L168 56L162 46Z" fill="#fff" stroke="#17325C" stroke-width="3" stroke-linejoin="round"/>
</svg>`;
const VOCAB_TOPICS = [['🏫','School','Trường học'],['🐾','Animals','Động vật'],['🩺','Body & health','Cơ thể và sức khỏe'],['⚽','Sports & hobbies','Thể thao, sở thích'],
  ['🗺️','Places & directions','Địa điểm, chỉ đường'],['⛅','Weather','Thời tiết'],['🚌','Transport','Phương tiện'],['🍎','Food','Đồ ăn'],['💼','Jobs','Nghề nghiệp'],['🎉','Holidays','Kỳ nghỉ']];
