// SAMPLE CATALOGUE. Every product, price and description here is placeholder data for the demo
// storefront and must be replaced with the real catalogue before launch. No reviews, ratings or
// sales figures are included on purpose: do not invent them.
import type { WorldId } from '@/lib/worlds';

export type ArtShape =
  | 'headphones' | 'watch' | 'speaker' | 'keyboard' | 'camera'
  | 'lipstick' | 'perfume' | 'sneaker' | 'bag' | 'sunglasses'
  | 'lamp' | 'chair' | 'vase' | 'pillow' | 'clock'
  | 'coffee' | 'tea' | 'chocolate' | 'honey' | 'tumbler';

export interface Product {
  id: string;
  world: Exclude<WorldId, 'launch'>;
  name: string;
  /** Model / line name set in the display face. */
  model: string;
  price: number;
  summary: string;
  description: string;
  specs: string[];
  art: ArtShape;
  /** Body colour and detail colour for the illustration. */
  colors: [string, string];
  isNew?: boolean;
}

export const products: Product[] = [
  // ── SF·01 แกดเจ็ต ─────────────────────────────────────────
  {
    id: 'nova-7', world: 'tech', name: 'หูฟังครอบหูไร้สาย', model: 'NOVA-7', price: 2490,
    summary: 'ตัดเสียงรบกวน ฟังต่อเนื่อง 40 ชั่วโมง',
    description: 'ฟองน้ำหุ้มหนังเทียมนุ่ม พับเก็บได้ ตัดเสียงรบกวนแบบแอกทีฟ ชาร์จ 10 นาทีฟังได้ 5 ชั่วโมง',
    specs: ['บลูทูธ 5.4', 'แบตเตอรี่ 40 ชม.', 'น้ำหนัก 248 ก.', 'ชาร์จ USB-C'],
    art: 'headphones', colors: ['#f6efe0', '#ff6a1f'], isNew: true,
  },
  {
    id: 'pulsar', world: 'tech', name: 'นาฬิกาอัจฉริยะ', model: 'PULSAR', price: 3290,
    summary: 'จอ AMOLED วัดชีพจรและการนอน',
    description: 'ตัวเรือนอะลูมิเนียม กันน้ำ 5 ATM แจ้งเตือนจากโทรศัพท์ ใช้งานได้ราว 9 วันต่อการชาร์จ',
    specs: ['จอ 1.43 นิ้ว', 'กันน้ำ 5 ATM', 'แบตเตอรี่ 9 วัน', 'สายซิลิโคน 2 ขนาด'],
    art: 'watch', colors: ['#1a1410', '#1fb5a8'],
  },
  {
    id: 'echo-dome', world: 'tech', name: 'ลำโพงพกพา', model: 'ECHO DOME', price: 1590,
    summary: 'เสียงรอบทิศ กันน้ำ IP67',
    description: 'ลำโพงทรงโดมกระจายเสียง 360 องศา ลอยน้ำได้ จับคู่สองตัวเป็นสเตอริโอได้',
    specs: ['กำลังขับ 20 W', 'กันน้ำ IP67', 'เล่นต่อเนื่อง 16 ชม.'],
    art: 'speaker', colors: ['#ff6a1f', '#1a1410'],
  },
  {
    id: 'orbit-75', world: 'tech', name: 'คีย์บอร์ดไร้สาย 75%', model: 'ORBIT 75', price: 2190,
    summary: 'สวิตช์เปลี่ยนได้ ปุ่มภาษาไทยพิมพ์ทนทาน',
    description: 'โครงอะลูมิเนียม ต่อได้ 3 อุปกรณ์ สลับด้วยปุ่มเดียว ปุ่มคีย์แคปพิมพ์ไทย-อังกฤษแบบ double-shot',
    specs: ['เชื่อมต่อ บลูทูธ / 2.4 GHz / สาย', 'สวิตช์แบบ Hot-swap', 'แบตเตอรี่ 4000 mAh'],
    art: 'keyboard', colors: ['#f6efe0', '#ffb347'],
  },
  {
    id: 'halo', world: 'tech', name: 'กล้องคอมแพกต์', model: 'HALO', price: 4890,
    summary: 'โทนสีฟิล์ม 12 แบบ ในตัวเล็กเท่าฝ่ามือ',
    description: 'เซนเซอร์ 1 นิ้ว เลนส์ 28 มม. ปรับโทนสีแบบฟิล์มได้จากแป้นหมุน ส่งรูปเข้าโทรศัพท์ทันที',
    specs: ['เซนเซอร์ 1 นิ้ว', 'เลนส์ 28 มม. f/2.8', 'วิดีโอ 4K'],
    art: 'camera', colors: ['#1a1410', '#f6efe0'],
  },

  // ── SF·02 แฟชั่นและความงาม ─────────────────────────────────
  {
    id: 'nebula-rose', world: 'style', name: 'ลิปสติกเนื้อแมตต์', model: 'NEBULA ROSE', price: 390,
    summary: 'ติดทน ไม่ตกร่อง สีกุหลาบอมส้ม',
    description: 'เนื้อบางเบา ผสมวิตามินอี ไม่ทำให้ปากแห้ง เกลี่ยง่ายทั้งแบบเต็มปากและไล่สี',
    specs: ['ขนาด 3.5 ก.', 'ติดทน 8 ชม.', 'ไม่ทดลองในสัตว์'],
    art: 'lipstick', colors: ['#c2185b', '#ffd166'], isNew: true,
  },
  {
    id: 'stardust', world: 'style', name: 'น้ำหอม', model: 'STARDUST 50 ml', price: 1290,
    summary: 'กลิ่นมะลิ อำพัน และไม้จันทน์',
    description: 'หัวน้ำหอมเข้มข้นแบบ Eau de Parfum กลิ่นเริ่มสดชื่นแล้วอบอุ่นขึ้นในช่วงบ่าย',
    specs: ['ขนาด 50 มล.', 'ความเข้มข้น Eau de Parfum', 'ติดทน 6–8 ชม.'],
    art: 'perfume', colors: ['#ffb0c4', '#ffd166'],
  },
  {
    id: 'moonwalk', world: 'style', name: 'รองเท้าผ้าใบ', model: 'MOONWALK', price: 2690,
    summary: 'พื้นโฟมเด้ง เบาเหมือนเดินบนดวงจันทร์',
    description: 'ผ้าถักระบายอากาศ พื้นยางกันลื่น พื้นรองในถอดซักได้ มีไซซ์ 36–45',
    specs: ['ไซซ์ 36–45', 'น้ำหนัก 280 ก./ข้าง', 'พื้นยางกันลื่น'],
    art: 'sneaker', colors: ['#f6efe0', '#9c2266'],
  },
  {
    id: 'orbit-sling', world: 'style', name: 'กระเป๋าสะพายข้าง', model: 'ORBIT SLING', price: 1490,
    summary: 'กันน้ำ ใส่แท็บเล็ต 11 นิ้วได้',
    description: 'ผ้าไนลอนเคลือบกันน้ำ ซิปเก็บของ 4 ช่อง สายปรับยาวได้ สะพายได้ทั้งหน้าและหลัง',
    specs: ['ความจุ 6 ลิตร', 'ผ้ากันน้ำ', 'สายปรับได้'],
    art: 'bag', colors: ['#2c0631', '#ffd166'],
  },
  {
    id: 'eclipse', world: 'style', name: 'แว่นกันแดด', model: 'ECLIPSE', price: 990,
    summary: 'เลนส์ตัดแสง UV400 กรอบน้ำหนักเบา',
    description: 'กรอบอะซิเตททรงกลมยุค 70 เลนส์ไล่สีชาอำพัน มาพร้อมซองหนังเทียม',
    specs: ['ป้องกันรังสี UV400', 'เลนส์ตัดแสงสะท้อน (Polarized)', 'กรอบอะซิเตท'],
    art: 'sunglasses', colors: ['#1a1410', '#ffb347'],
  },

  // ── SF·03 แต่งบ้าน ───────────────────────────────────────
  {
    id: 'luna', world: 'home', name: 'โคมไฟตั้งโต๊ะ', model: 'LUNA', price: 1190,
    summary: 'ไฟวอร์มไวท์ หรี่ได้ 5 ระดับ',
    description: 'โคมทรงพระจันทร์ครึ่งดวง ฐานเหล็กพ่นสี แตะเพื่อหรี่แสง ไม่ร้อนมือ',
    specs: ['LED 8 W', 'หรี่ได้ 5 ระดับ', 'สูง 38 ซม.'],
    art: 'lamp', colors: ['#ffc36b', '#1fb5a8'], isNew: true,
  },
  {
    id: 'dune', world: 'home', name: 'เก้าอี้ไม้ยางพารา', model: 'DUNE', price: 3490,
    summary: 'พนักโค้งรับหลัง ไม้จริงทั้งตัว',
    description: 'ไม้ยางพาราอบแห้ง ทำสีน้ำมันธรรมชาติ เบาะผ้าถอดซักได้ ประกอบเองด้วยน็อต 8 ตัว',
    specs: ['วัสดุ ไม้ยางพารา', 'รับน้ำหนัก 120 กก.', 'สูง 78 ซม.'],
    art: 'chair', colors: ['#c4532c', '#ffc36b'],
  },
  {
    id: 'crater', world: 'home', name: 'แจกันเซรามิก', model: 'CRATER', price: 690,
    summary: 'ผิวเคลือบด้านลายหลุมอุกกาบาต',
    description: 'ปั้นมือทีละใบ ลายผิวจึงต่างกันเล็กน้อย ใส่น้ำได้ ใช้กับดอกไม้สดหรือแห้ง',
    specs: ['สูง 22 ซม.', 'เซรามิกเคลือบด้าน', 'ปั้นมือ'],
    art: 'vase', colors: ['#1fb5a8', '#f6efe0'],
  },
  {
    id: 'comet', world: 'home', name: 'หมอนอิง', model: 'COMET', price: 450,
    summary: 'ผ้าลินินปักลายดาวหาง',
    description: 'ปลอกผ้าลินินผสมฝ้าย ถอดซักได้ ไส้หมอนใยสังเคราะห์คืนตัวดี',
    specs: ['ขนาด 45 × 45 ซม.', 'ผ้าลินินผสมฝ้าย', 'ปลอกถอดซักได้'],
    art: 'pillow', colors: ['#231040', '#ffc36b'],
  },
  {
    id: 'zenith', world: 'home', name: 'นาฬิกาแขวนผนัง', model: 'ZENITH', price: 890,
    summary: 'เข็มเดินเงียบ ไม่มีเสียงติ๊ก',
    description: 'หน้าปัดเลขยุค 70 กรอบโลหะพ่นสี กลไกเดินเรียบไม่มีเสียงรบกวนตอนนอน',
    specs: ['เส้นผ่านศูนย์กลาง 30 ซม.', 'กลไกเงียบ', 'ถ่าน AA 1 ก้อน'],
    art: 'clock', colors: ['#f6efe0', '#c4532c'],
  },

  // ── SF·04 อาหารและเครื่องดื่ม ─────────────────────────────
  {
    id: 'nebula-blend', world: 'taste', name: 'กาแฟคั่วกลาง', model: 'NEBULA BLEND', price: 320,
    summary: 'อาราบิก้าดอยช้าง โน้ตคาราเมลและส้ม',
    description: 'เมล็ดอาราบิก้าจากภาคเหนือ คั่วกลาง บดตามสั่งหรือส่งเป็นเมล็ด คั่วใหม่ทุกสัปดาห์',
    specs: ['น้ำหนัก 250 ก.', 'ระดับการคั่ว: กลาง', 'เลือกได้ทั้งแบบเมล็ดและแบบบด'],
    art: 'coffee', colors: ['#1a1410', '#d8f26a'], isNew: true,
  },
  {
    id: 'star-jasmine', world: 'taste', name: 'ชาเขียวมะลิ', model: 'STAR JASMINE', price: 220,
    summary: 'ใบชาอบดอกมะลิสด หอมนุ่ม',
    description: 'ใบชาเขียวอบกับดอกมะลิสดหลายรอบ ชงร้อนหรือสกัดเย็นก็ได้ บรรจุกระป๋องกันแสง',
    specs: ['น้ำหนัก 80 ก.', 'ใบชาเต็มใบ', 'กระป๋องปิดสนิท'],
    art: 'tea', colors: ['#1c7f63', '#f6efe0'],
  },
  {
    id: 'dark-matter', world: 'taste', name: 'ดาร์กช็อกโกแลต 70%', model: 'DARK MATTER', price: 180,
    summary: 'โกโก้ไทย ขมนุ่ม ไม่หวานจัด',
    description: 'โกโก้จากสวนในภาคใต้ หมักและคั่วเอง น้ำตาลมะพร้าว ไม่มีไขมันพืชผสม',
    specs: ['น้ำหนัก 70 ก.', 'โกโก้ 70%', 'น้ำตาลมะพร้าว'],
    art: 'chocolate', colors: ['#3b2016', '#ff4f7b'],
  },
  {
    id: 'solar-honey', world: 'taste', name: 'น้ำผึ้งดอกลำไย', model: 'SOLAR HONEY', price: 260,
    summary: 'น้ำผึ้งแท้ เก็บจากสวนลำไยภาคเหนือ',
    description: 'น้ำผึ้งเดือนห้า กรองหยาบเพื่อเก็บกลิ่นดอกไม้ บรรจุขวดแก้วฝาไม้',
    specs: ['น้ำหนัก 350 ก.', 'น้ำผึ้งแท้ 100%', 'ขวดแก้ว'],
    art: 'honey', colors: ['#ffb347', '#1a1410'],
  },
  {
    id: 'orbit-tumbler', world: 'taste', name: 'แก้วเก็บอุณหภูมิ', model: 'ORBIT 600 ml', price: 590,
    summary: 'เย็นนาน 24 ชม. ร้อนนาน 12 ชม.',
    description: 'สแตนเลสสองชั้นสุญญากาศ ฝาปิดกันหก หลอดซิลิโคนถอดล้างได้ ใส่ช่องวางแก้วในรถได้',
    specs: ['ความจุ 600 มล.', 'สแตนเลส 304', 'เย็น 24 ชม.'],
    art: 'tumbler', colors: ['#ff4f7b', '#f6efe0'],
  },
];

export const featuredId = 'nova-7';

export const productsIn = (world: Product['world']) => products.filter((p) => p.world === world);
export const productById = (id: string) => products.find((p) => p.id === id);
export const formatPrice = (baht: number) => `฿${baht.toLocaleString('th-TH')}`;
