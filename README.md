# MITI — ร้านค้าทะลุประตูมิติ

เว็บร้านค้าแบบเลื่อนแล้วบินผ่านประตูวาร์ป 3D เข้าโลกสินค้า 4 หมวด (แกดเจ็ต · แฟชั่น · บ้าน · อาหาร)
สร้างตามโครงใน [BLUEPRINT.md](BLUEPRINT.md) โดยย้ายมาใช้ Next.js

## รัน

```sh
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

ต้องใช้ Node.js 20.9 ขึ้นไป

## โครงไฟล์

| ไฟล์ | หน้าที่ |
|---|---|
| `lib/worlds.ts` | ค่าทุกโลกในที่เดียว: id, ชื่อ, สีท้องฟ้า, สีเน้น, ระยะปีแสง |
| `lib/journeyMath.ts` | progress → การเดินทางของกล้อง, จังหวะข้ามประตู, ระยะทาง (ไม่ import three) |
| `lib/scroll.ts` | แปลงตำแหน่งเลื่อนเป็น progress |
| `lib/scene/createScene.ts` | renderer, กล้อง, frame loop, ฝักสินค้าเมื่อใส่ตะกร้า |
| `lib/scene/sets.ts` | ฉากแต่ละโลก, ประตูวาร์ป, ดาว, เส้นความเร็ว |
| `components/Store.tsx` | หน้าเว็บทั้งหมด: ปก, ช่วงเดินทาง, ชั้นสินค้า, แถบสถานะ |
| `components/CartContext.tsx` | ตะกร้า เก็บใน localStorage |
| `data/products.ts` | **ข้อมูลสินค้าตัวอย่าง** ต้องแทนด้วยสินค้าจริงก่อนเปิดร้าน |

## สิ่งที่ยังไม่มี

- ระบบชำระเงิน (ปุ่ม "ไปชำระเงิน" ปิดไว้พร้อมข้อความแจ้ง)
- หน้าสินค้าแยกที่มี URL ของตัวเอง
- รูปสินค้าจริง (ตอนนี้เป็นภาพวาด SVG ใน `components/ProductArt.tsx`)
