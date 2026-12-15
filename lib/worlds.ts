// Single source of truth for the journey (BLUEPRINT §17 step 4: keep chapter values in one config).
// Never import three here: the page shell imports this before the 3D bundle loads.

export type WorldId = 'launch' | 'tech' | 'style' | 'home' | 'taste';

export interface World {
  id: WorldId;
  /** Series code printed on the cover corner, e.g. "SF·01". */
  code: string;
  /** Short name used in nav, rail and status capsule. */
  short: string;
  /** Full Thai title of the world (category). */
  title: string;
  /** Second line of the heading. */
  subtitle: string;
  blurb: string;
  /** Sky gradient behind the transparent canvas: top, middle, horizon. */
  sky: [string, string, string];
  /** Scene fog / far colour (hex number for three). */
  fog: number;
  /** Accent used for the world's chips, sticker and portal glow. */
  accent: string;
  /** World colour for small text on cream paper (≥ 4.5:1). */
  ink: string;
  /** Text colour that reads on the accent. */
  onAccent: string;
  /** Browser chrome colour while this world is active. */
  themeColor: string;
}

export const worlds: World[] = [
  {
    id: 'launch',
    code: 'SF·00',
    short: 'ท่าออก',
    title: 'ช้อปข้าม 4 มิติ',
    subtitle: 'ในการเลื่อนครั้งเดียว',
    blurb:
      'MITI คือร้านค้าที่แต่ละหมวดสินค้าเป็นโลกของตัวเอง เลื่อนลงเพื่อบินทะลุประตูวาร์ปไปทีละโลก เลือกของใส่ตะกร้าได้ตลอดทาง',
    sky: ['#170b33', '#6b1d5c', '#ff7a59'],
    fog: 0x3a1448,
    accent: '#ffb347',
    ink: '#8a3d12',
    onAccent: '#1a1208',
    themeColor: '#170b33',
  },
  {
    id: 'tech',
    code: 'SF·01',
    short: 'แกดเจ็ต',
    title: 'โลกแกดเจ็ต',
    subtitle: 'เสียง เวลา และภาพ',
    blurb: 'หูฟัง นาฬิกา ลำโพง และอุปกรณ์ที่อยู่กับคุณทั้งวัน ออกแบบให้ทนและใช้ง่าย',
    sky: ['#04262c', '#0d6b67', '#ff9a3c'],
    fog: 0x0b4b4b,
    accent: '#ff6a1f',
    ink: '#0b5c58',
    onAccent: '#1a0d04',
    themeColor: '#04262c',
  },
  {
    id: 'style',
    code: 'SF·02',
    short: 'แฟชั่น',
    title: 'โลกแฟชั่นและความงาม',
    subtitle: 'แต่งตัวให้เข้ากับดาวของคุณ',
    blurb: 'ลิปสติก น้ำหอม รองเท้า และกระเป๋า คัดสีและวัสดุที่ใส่ได้จริงทุกวัน',
    sky: ['#2c0631', '#9c2266', '#ffb0c4'],
    fog: 0x6a1650,
    accent: '#ffd166',
    ink: '#8e1f5c',
    onAccent: '#1d1405',
    themeColor: '#2c0631',
  },
  {
    id: 'home',
    code: 'SF·03',
    short: 'บ้าน',
    title: 'โลกของแต่งบ้าน',
    subtitle: 'ที่พักใต้ดวงจันทร์สองดวง',
    blurb: 'โคมไฟ เก้าอี้ แจกัน และของชิ้นเล็กที่ทำให้ห้องอบอุ่นขึ้น',
    sky: ['#231040', '#b4482b', '#ffc36b'],
    fog: 0x7a3324,
    accent: '#1fb5a8',
    ink: '#9a3a20',
    onAccent: '#04201d',
    themeColor: '#231040',
  },
  {
    id: 'taste',
    code: 'SF·04',
    short: 'อาหาร',
    title: 'โลกอาหารและเครื่องดื่ม',
    subtitle: 'รสชาติจากทะเลสีเขียว',
    blurb: 'กาแฟ ชา ช็อกโกแลต และน้ำผึ้ง คั่ว ชง และบรรจุใหม่ทุกสัปดาห์',
    sky: ['#0b2a1c', '#4a9a3c', '#e2f56b'],
    fog: 0x135b48,
    accent: '#ff4f7b',
    ink: '#2f6b26',
    onAccent: '#24060f',
    themeColor: '#0b2a1c',
  },
];

export const worldCount = worlds.length;
/** Last reachable progress value (BLUEPRINT §5.1: N - 0.3). */
export const progressMax = worldCount - 0.3;
/** Distance shown to the visitor, in light-years, per station (N + 1 values). */
export const lightYears = [0, 4.2, 9.6, 15.1, 21.7, 26.4];

export const worldIndex = (id: WorldId) => worlds.findIndex((w) => w.id === id);
