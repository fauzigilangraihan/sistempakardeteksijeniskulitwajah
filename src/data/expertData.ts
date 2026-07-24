export interface Symptom {
  id: string; // e.g. "G001"
  code: string;
  name: string;
}

export interface SkinType {
  id: string; // e.g. "K01"
  name: string;
  description: string;
  symptoms: { [symptomId: string]: number }; // symptomId -> cfPakar
  solutions: string[];
  color: string;
  badgeBg: string;
}

export interface CertaintyOption {
  label: string;
  value: number;
  description: string;
}

export const CERTAINTY_OPTIONS: CertaintyOption[] = [
  { label: 'Tidak Tahu (Unknown)', value: 0.0, description: 'Tidak merasakan atau tidak yakin ada gejala ini' },
  { label: 'Kemungkinan (Maybe)', value: 0.4, description: 'Mungkin merasakan gejala ini tetapi ragu-ragu' },
  { label: 'Kemungkinan Besar (Probably)', value: 0.6, description: 'Cenderung merasakan gejala ini' },
  { label: 'Hampir Pasti (Almost Certainly)', value: 0.8, description: 'Hampir yakin merasakan gejala ini' },
  { label: 'Pasti (Definitely)', value: 1.0, description: 'Sangat pasti merasakan gejala ini' },
];

export const SYMPTOMS: Symptom[] = [
  { id: 'G001', code: 'G001', name: 'Tidak berminyak' },
  { id: 'G002', code: 'G002', name: 'Segar dan halus' },
  { id: 'G003', code: 'G003', name: 'Bahan-bahan kosmetik mudah menempel di kulit' },
  { id: 'G004', code: 'G004', name: 'Terlihat sehat' },
  { id: 'G005', code: 'G005', name: 'Tidak berjerawat' },
  { id: 'G006', code: 'G006', name: 'Mudah dalam memilih kosmetik' },
  { id: 'G007', code: 'G007', name: 'Pori-pori kulit besar terutama di area hidung, pipi, dagu' },
  { id: 'G008', code: 'G008', name: 'Kulit di bagian wajah terlihat mengkilat' },
  { id: 'G009', code: 'G009', name: 'Sering ditumbuhi jerawat' },
  { id: 'G010', code: 'G010', name: 'Kulit kelihatan kering sekali' },
  { id: 'G011', code: 'G011', name: 'Pori-pori halus' },
  { id: 'G012', code: 'G012', name: 'Tekstur kulit wajah tipis' },
  { id: 'G013', code: 'G013', name: 'Cepat menampakkan kerutan-kerutan' },
  { id: 'G014', code: 'G014', name: 'Sebagian kulit kelihatan berminyak' },
  { id: 'G015', code: 'G015', name: 'Sebagian kulit kelihatan kering' },
  { id: 'G016', code: 'G016', name: 'Kadang berjerawat' },
  { id: 'G017', code: 'G017', name: 'Susah mendapat hasil polesan kosmetik yang sempurna' },
  { id: 'G018', code: 'G018', name: 'Mudah alergi' },
  { id: 'G019', code: 'G019', name: 'Mudah iritasi dan terluka' },
  { id: 'G020', code: 'G020', name: 'Kulit mudah terlihat kemerahan' },
];

export const SKIN_TYPES: SkinType[] = [
  {
    id: 'K01',
    name: 'Kulit Normal',
    description: 'Kulit wajah yang seimbang antara kadar air dan minyak, kenyal, segar, dan jarang bermasalah.',
    symptoms: {
      G001: 0.8,
      G002: 0.8,
      G003: 0.8,
      G004: 0.8,
      G005: 0.8,
      G006: 0.8,
      G011: 0.8,
    },
    solutions: [
      'Membersihkan wajah cukup dengan air, ketika kulit wajah dalam keadaan tanpa make up.',
      'Jika kulit wajah dalam keadaan bermakeup, bisa dibersihkan menggunakan milk cleanser, face tonic dan facial foam.',
      'Bisa menggunakan face tonic dan krim pelembab, ketika musim panas. Karena di musim panas kulit normal akan terasa agak kering.',
      'Perawatan facial di klinik kecantikan diperlukan sewaktu-waktu saja, cukup 1 kali dalam 3 bulan.',
      'Menggunakan krim tabir surya untuk melindungi dari panas sinar matahari.',
    ],
    color: '#10B981',
    badgeBg: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  },
  {
    id: 'K02',
    name: 'Kulit Berminyak',
    description: 'Kulit dengan produksi sebum berlebih yang cenderung mengkilat dan rentan ditumbuhi jerawat.',
    symptoms: {
      G007: 0.8,
      G008: 0.8,
      G009: 0.8,
      G016: 0.8,
    },
    solutions: [
      'Membersihkan wajah menggunakan facial foam, kemudian dibilas sampai bersih.',
      'Setelah mencuci wajah, gunakan face tonic untuk menyegarkan dan meringkas pori-pori.',
    ],
    color: '#F59E0B',
    badgeBg: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
  },
  {
    id: 'K03',
    name: 'Kulit Kering',
    description: 'Kulit yang kekurangan kelembapan alami, terasa kaku/tertarik, dan mudah timbul garis halus.',
    symptoms: {
      G001: 0.6,
      G005: 0.6,
      G010: 0.8,
      G011: 0.6,
      G012: 0.6,
    },
    solutions: [
      'Gunakan krim pelembap sesering mungkin, baik pada siang maupun malam hari.',
      'Gunakan tabir surya pada siang hari, karena kulit kering ini sangat mudah terkena flek kecokelatan.',
      'Jangan terlalu sering menggunakan sabun wajah agar kelembapan alami tidak terangkat.',
    ],
    color: '#3B82F6',
    badgeBg: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  },
  {
    id: 'K04',
    name: 'Kulit Kombinasi',
    description: 'Kombinasi antara area berminyak (biasanya T-Zone: dahi, hidung, chin) dan area kering/normal.',
    symptoms: {
      G007: 0.6,
      G014: 0.4,
      G015: 0.6,
      G016: 0.4,
      G017: 0.6,
    },
    solutions: [
      'Gunakan selalu facial foam, milk cleanser dan face tonic yang cocok untuk kulit kombinasi.',
      'Lakukan perawatan facial di salon kecantikan sebulan sekali.',
      'Oleskan tipis-tipis krim atau lotion pencegah komedo pada malam hari.',
    ],
    color: '#8B5CF6',
    badgeBg: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
  },
  {
    id: 'K05',
    name: 'Kulit Sensitif',
    description: 'Kulit yang mudah bereaksi, memerah, gatal, atau iritasi akibat pemakaian kosmetik atau perubahan cuaca.',
    symptoms: {
      G012: 0.8,
      G018: 0.8,
      G019: 0.8,
      G020: 0.8,
    },
    solutions: [
      'Perawatan kulit sensitif ditujukan untuk melindungi kulit serta mengurangi dan menanggulangi iritasi.',
      'Diperlukan bantuan dokter kulit atau dermatolog untuk memeriksanya dalam tes alergi-imunologi.',
      'Apabila dideteksi alergi, maka biasanya pasien akan diberi beberapa allergen untuk mengetahui kadar sensitivitas kulit.',
    ],
    color: '#EC4899',
    badgeBg: 'bg-pink-500/10 text-pink-600 border-pink-500/20',
  },
];
