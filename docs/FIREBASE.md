# ตั้งค่า Firebase (ทำครั้งเดียว)

แอปจะใช้ระบบบัญชีจริงเมื่อมีไฟล์ `www/firebase-config.js` ถ้าไม่มีไฟล์นี้ แอปจะเป็นโหมดตัวอย่าง (ล็อกอินจำลอง ข้อมูลเก็บในเครื่อง)

## สิ่งที่เจ้าของต้องทำ

1. เข้า https://console.firebase.google.com แล้วสร้างโปรเจกต์ใหม่ (เช่น `weekly-planner`)
2. **Authentication > Sign-in method** เปิด 3 วิธี
   - Google
   - Email/Password
   - Facebook: ต้องสร้างแอปที่ https://developers.facebook.com ก่อน แล้วเอา App ID กับ App Secret มาใส่ และเอา OAuth redirect URI ที่ Firebase ให้ ไปใส่ในแอป Facebook
3. **Firestore Database** กด Create database (เลือก region `asia-southeast1`) แล้วคัดลอกกฎจากไฟล์ `firestore.rules` ไปวางในแท็บ Rules
4. **Project settings > Your apps** เพิ่ม Web app แล้วคัดลอกค่า config
5. คัดลอก `www/firebase-config.example.js` เป็น `www/firebase-config.js` แล้วใส่ค่า config (ค่าเหล่านี้ไม่ใช่รหัสลับ เก็บใน repo ได้)
6. **Authentication > Settings > Authorized domains** เพิ่มโดเมนที่ใช้เปิดแอป (เช่น `localhost`)

## ทดสอบบนคอมพิวเตอร์

```
npm run serve   # เปิด http://localhost:8080
```

## เมื่อทำเป็นแอป Android

การล็อกอิน Google และ Facebook แบบ popup ใช้ในแอป Android (WebView) ไม่ได้ ขั้นต่อไปจะเปลี่ยนไปใช้ปลั๊กอิน `@capacitor-firebase/authentication` ซึ่งต้องใช้ไฟล์ `google-services.json` จาก Firebase (ไฟล์นี้ไม่ต้องใส่ใน repo) ส่วนล็อกอินด้วยอีเมลใช้ได้เลย

## ข้อมูลที่เก็บ

- `users/{uid}` เอกสารเดียวต่อคน มีงาน หมวด แผน และการตั้งค่าทั้งหมด (ฟิลด์ `json`)
- คนอื่นอ่านหรือแก้ไม่ได้ (ดู `firestore.rules`)
- สถานะทดลองใช้และสมาชิกตอนนี้ยังเก็บในเอกสารนี้ ซึ่งผู้ใช้แก้เองได้ ตอนทำ Google Play Billing จะย้ายไปตรวจที่เซิร์ฟเวอร์ (Cloud Functions)
