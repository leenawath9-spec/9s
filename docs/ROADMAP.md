# Roadmap: จากตัวทดลองสู่ Google Play

1. **Firebase**: Authentication (Google, Facebook, อีเมล), Firestore เก็บข้อมูลต่อผู้ใช้ แทน `Platform.load/save`
2. **Capacitor Android**: `npx cap add android`, แจ้งเตือนสิ้นวันด้วย Local Notifications (ปุ่ม เสร็จ / เลื่อน) แทน `Platform.notify`
3. **เสียง**: ปลั๊กอิน speech recognition ภาษาไทย แทน `Platform.voice`
4. **สมาชิก**: Google Play Billing (รายเดือน 50 บาท, รายปี 490 บาท, ทดลองฟรี 3 วัน) ตรวจสิทธิ์ที่เซิร์ฟเวอร์ (Cloud Functions), หมดทดลอง = ดูได้อย่างเดียว
5. **บัญชี**: กู้คืนการซื้อ, ส่งออกข้อมูล, ลบบัญชีในแอปและหน้าเว็บ, หน้านโยบายความเป็นส่วนตัว
6. **วิดเจ็ต Android** (Kotlin, Glance) และ **Wear OS** (ไทล์ + แจ้งเตือน + เสียง) แตะเดียว = ทำอย่างเดียว
7. ภาษาอังกฤษ
8. ทดสอบปิด 12 คน 14 วัน แล้วส่งขึ้น Play Store

สิ่งที่เจ้าของต้องทำเอง: บัญชี Google Play Console, โปรเจกต์ Firebase, แอป Facebook Developer, คีย์เซ็นแอป, ผู้ทดสอบ 12 คน
