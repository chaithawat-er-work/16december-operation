// ตั้งค่าเว็บแผนที่จุด standby — แก้ไฟล์นี้ได้ในหน้าเว็บ GitHub (กดดินสอ ✏️ → Commit changes)
window.STANDBY_CONFIG = {
  onlyStandby: true,
  // รหัส Google Sheet: ส่วนที่อยู่ระหว่าง /d/ กับ /edit ในลิงก์ เช่น docs.google.com/spreadsheets/d/รหัส/edit
  // Sheet ต้องแชร์แบบ "ทุกคนที่มีลิงก์ ดูได้"
  sheetId: '1Z_qfnas64y5uhJYkru60F3tEjkmdr-nYabwZdhvHWts',
  // ชื่อแท็บใน Sheet: data = ตารางจุดจอด, settings = ตารางตั้งค่า (ไม่มีก็ได้)
  tabs: { data: 'จุดจอด', settings: 'ตั้งค่า' },
  // ภาพ header (ไฟล์ในโฟลเดอร์เดียวกัน)
  heroImage: 'header.jpg',
  // ค่าเริ่มต้น ใช้เมื่อ Sheet ไม่มีแท็บตั้งค่า หรือช่องนั้นว่าง
  defaults: {
    'บรรทัดบน': 'ศูนย์เอราวัณ สำนักการแพทย์ กรุงเทพมหานคร · ประจำวันที่ 16 ธันวาคม 2569',
    'หัวข้อ': 'Dashboard ทีมชุดปฏิบัติการทางการแพทย์ | งานพระราชทานเพลิงพระบรมศพ | สมเด็จพระบรมราชชนนีพันปีหลวง',  // " | " = ขึ้นบรรทัดใหม่
    'บรรทัดล่าง': 'Royal Cremation Ceremony of Her Majesty Queen Sirikit The Queen Mother',
    'ธีม': 'ไว้ทุกข์'
  },
  fallback: { settings: [], rows: [] }
};
