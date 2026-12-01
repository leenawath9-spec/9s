# Weekly Planner

แอปวางแผนรายสัปดาห์สำหรับคนทำหลายงาน: กำหนดหมวดงานให้แต่ละวัน แอปจัดงานลงวันและย้ายงานค้างให้อัตโนมัติ

- ตัวทดลอง (claude.ai artifact): https://claude.ai/artifact/Mj3qnmBNK99mUvT2eFEpU3
- สเปก: https://claude.ai/artifact/KyfZVdjxgcjpBExhAf4uux
- แบบจำลองหน้าจอ: https://claude.ai/artifact/GaBW2R335syT7TxzH3vFhZ
- ตัวอย่างวิดเจ็ตและนาฬิกา: https://claude.ai/artifact/CjppG3Qmaa5iH1rH8mYfgu

## โครงสร้าง

- `www/index.html` แอปทั้งหมด (HTML + JS ไฟล์เดียว ยกมาจากตัวทดลอง v4.1)
- ส่วนที่ต้องเปลี่ยนตอนทำแอปจริงอยู่ใน `Platform` ในไฟล์เดียว: เก็บข้อมูล, เสียง, แจ้งเตือน
- `www/platform-firebase.js` ล็อกอิน (Google, Facebook, อีเมล) และเก็บข้อมูลต่อผู้ใช้ด้วย Firebase
- `docs/FIREBASE.md` ขั้นตอนตั้งค่า Firebase ที่เจ้าของต้องทำเอง
- `docs/ROADMAP.md` ขั้นตอนการย้ายไปเป็นแอป Android

## รันบนคอมพิวเตอร์

```
npm install
npm run serve   # เปิด http://localhost:8080
```
