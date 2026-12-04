export type SEBEventType = 'libur_nasional' | 'cuti_bersama' | 'hari_besar';

export interface SEBEvent {
  date: string; // YYYY-MM-DD
  title: string;
  type: SEBEventType;
  sourceLabel: string;
  description?: string;
}

/**
 * Daftar Resmi Libur Nasional & Cuti Bersama sesuai SKB 3 Menteri (SEB Pemerintah RI)
 * Tahun 2025, 2026, dan 2027 + Hari Besar Nasional & Pendidikan Indonesia.
 */
const SKB_HOLIDAYS_BY_YEAR: Record<number, Omit<SEBEvent, 'sourceLabel'>[]> = {
  2025: [
    { date: '2025-01-01', title: 'Tahun Baru 2025 Masehi', type: 'libur_nasional' },
    { date: '2025-01-27', title: 'Isra Mikraj Nabi Muhammad SAW', type: 'libur_nasional' },
    { date: '2025-01-28', title: 'Cuti Bersama Tahun Baru Imlek 2576 Kongzili', type: 'cuti_bersama' },
    { date: '2025-01-29', title: 'Tahun Baru Imlek 2576 Kongzili', type: 'libur_nasional' },
    { date: '2025-03-28', title: 'Cuti Bersama Hari Suci Nyepi 1947', type: 'cuti_bersama' },
    { date: '2025-03-29', title: 'Hari Suci Nyepi (Tahun Baru Saka 1947)', type: 'libur_nasional' },
    { date: '2025-03-31', title: 'Hari Raya Idulfitri 1446 H', type: 'libur_nasional' },
    { date: '2025-04-01', title: 'Hari Raya Idulfitri 1446 H', type: 'libur_nasional' },
    { date: '2025-04-02', title: 'Cuti Bersama Idulfitri 1446 H', type: 'cuti_bersama' },
    { date: '2025-04-03', title: 'Cuti Bersama Idulfitri 1446 H', type: 'cuti_bersama' },
    { date: '2025-04-04', title: 'Cuti Bersama Idulfitri 1446 H', type: 'cuti_bersama' },
    { date: '2025-04-07', title: 'Cuti Bersama Idulfitri 1446 H', type: 'cuti_bersama' },
    { date: '2025-04-18', title: 'Wafat Yesus Kristus', type: 'libur_nasional' },
    { date: '2025-04-20', title: 'Kebangkitan Yesus Kristus (Paskah)', type: 'libur_nasional' },
    { date: '2025-05-01', title: 'Hari Buruh Internasional', type: 'libur_nasional' },
    { date: '2025-05-12', title: 'Hari Raya Waisak 2569 BE', type: 'libur_nasional' },
    { date: '2025-05-13', title: 'Cuti Bersama Hari Raya Waisak 2569 BE', type: 'cuti_bersama' },
    { date: '2025-05-29', title: 'Kenaikan Yesus Kristus', type: 'libur_nasional' },
    { date: '2025-05-30', title: 'Cuti Bersama Kenaikan Yesus Kristus', type: 'cuti_bersama' },
    { date: '2025-06-01', title: 'Hari Lahir Pancasila', type: 'libur_nasional' },
    { date: '2025-06-06', title: 'Hari Raya Iduladha 1446 H', type: 'libur_nasional' },
    { date: '2025-06-09', title: 'Cuti Bersama Iduladha 1446 H', type: 'cuti_bersama' },
    { date: '2025-06-27', title: '1 Muharam Tahun Baru Islam 1447 H', type: 'libur_nasional' },
    { date: '2025-08-17', title: 'Hari Proklamasi Kemerdekaan RI', type: 'libur_nasional' },
    { date: '2025-09-05', title: 'Maulid Nabi Muhammad SAW', type: 'libur_nasional' },
    { date: '2025-12-25', title: 'Kelahiran Yesus Kristus (Natal)', type: 'libur_nasional' },
    { date: '2025-12-26', title: 'Cuti Bersama Kelahiran Yesus Kristus', type: 'cuti_bersama' },
  ],
  2026: [
    // Libur Nasional SKB 3 Menteri 2026
    { date: '2026-01-01', title: 'Tahun Baru 2026 Masehi', type: 'libur_nasional' },
    { date: '2026-01-16', title: 'Isra Mikraj Nabi Muhammad SAW', type: 'libur_nasional' },
    { date: '2026-02-16', title: 'Cuti Bersama Tahun Baru Imlek 2577 Kongzili', type: 'cuti_bersama' },
    { date: '2026-02-17', title: 'Tahun Baru Imlek 2577 Kongzili', type: 'libur_nasional' },
    { date: '2026-03-18', title: 'Cuti Bersama Hari Suci Nyepi (Tahun Baru Saka 1948)', type: 'cuti_bersama' },
    { date: '2026-03-19', title: 'Hari Suci Nyepi (Tahun Baru Saka 1948)', type: 'libur_nasional' },
    { date: '2026-03-20', title: 'Cuti Bersama Hari Raya Idulfitri 1447 H', type: 'cuti_bersama' },
    { date: '2026-03-21', title: 'Hari Raya Idulfitri 1447 H (Hari ke-1)', type: 'libur_nasional' },
    { date: '2026-03-22', title: 'Hari Raya Idulfitri 1447 H (Hari ke-2)', type: 'libur_nasional' },
    { date: '2026-03-23', title: 'Cuti Bersama Hari Raya Idulfitri 1447 H', type: 'cuti_bersama' },
    { date: '2026-03-24', title: 'Cuti Bersama Hari Raya Idulfitri 1447 H', type: 'cuti_bersama' },
    { date: '2026-04-03', title: 'Wafat Yesus Kristus (Jumat Agung)', type: 'libur_nasional' },
    { date: '2026-04-05', title: 'Kebangkitan Yesus Kristus (Paskah)', type: 'libur_nasional' },
    { date: '2026-05-01', title: 'Hari Buruh Internasional', type: 'libur_nasional' },
    { date: '2026-05-14', title: 'Kenaikan Yesus Kristus', type: 'libur_nasional' },
    { date: '2026-05-15', title: 'Cuti Bersama Kenaikan Yesus Kristus', type: 'cuti_bersama' },
    { date: '2026-05-27', title: 'Hari Raya Iduladha 1447 H', type: 'libur_nasional' },
    { date: '2026-05-28', title: 'Cuti Bersama Hari Raya Iduladha 1447 H', type: 'cuti_bersama' },
    { date: '2026-05-31', title: 'Hari Raya Waisak 2570 BE', type: 'libur_nasional' },
    { date: '2026-06-01', title: 'Hari Lahir Pancasila', type: 'libur_nasional' },
    { date: '2026-06-16', title: '1 Muharam Tahun Baru Islam 1448 H', type: 'libur_nasional' },
    { date: '2026-08-17', title: 'Hari Proklamasi Kemerdekaan RI ke-81', type: 'libur_nasional' },
    { date: '2026-08-25', title: 'Maulid Nabi Muhammad SAW', type: 'libur_nasional' },
    { date: '2026-12-24', title: 'Cuti Bersama Kelahiran Yesus Kristus (Natal)', type: 'cuti_bersama' },
    { date: '2026-12-25', title: 'Kelahiran Yesus Kristus (Hari Raya Natal)', type: 'libur_nasional' },
  ],
  2027: [
    // Libur Nasional & Cuti Bersama SKB 3 Menteri 2027
    { date: '2027-01-01', title: 'Tahun Baru 2027 Masehi', type: 'libur_nasional' },
    { date: '2027-01-05', title: 'Isra Mikraj Nabi Muhammad SAW 1448 H', type: 'libur_nasional' },
    { date: '2027-02-05', title: 'Cuti Bersama Tahun Baru Imlek 2578 Kongzili', type: 'cuti_bersama' },
    { date: '2027-02-06', title: 'Tahun Baru Imlek 2578 Kongzili', type: 'libur_nasional' },
    { date: '2027-03-08', title: 'Hari Suci Nyepi (Tahun Baru Saka 1949)', type: 'libur_nasional' },
    { date: '2027-03-09', title: 'Cuti Bersama Hari Raya Idulfitri 1448 H', type: 'cuti_bersama' },
    { date: '2027-03-10', title: 'Hari Raya Idulfitri 1448 H (Hari ke-1)', type: 'libur_nasional' },
    { date: '2027-03-11', title: 'Hari Raya Idulfitri 1448 H (Hari ke-2)', type: 'libur_nasional' },
    { date: '2027-03-12', title: 'Cuti Bersama Hari Raya Idulfitri 1448 H', type: 'cuti_bersama' },
    { date: '2027-03-15', title: 'Cuti Bersama Hari Raya Idulfitri 1448 H', type: 'cuti_bersama' },
    { date: '2027-03-25', title: 'Cuti Bersama Wafat Yesus Kristus', type: 'cuti_bersama' },
    { date: '2027-03-26', title: 'Wafat Yesus Kristus', type: 'libur_nasional' },
    { date: '2027-03-28', title: 'Kebangkitan Yesus Kristus (Paskah)', type: 'libur_nasional' },
    { date: '2027-05-01', title: 'Hari Buruh Internasional', type: 'libur_nasional' },
    { date: '2027-05-06', title: 'Kenaikan Yesus Kristus', type: 'libur_nasional' },
    { date: '2027-05-17', title: 'Hari Raya Iduladha 1448 H', type: 'libur_nasional' },
    { date: '2027-05-18', title: 'Cuti Bersama Hari Raya Iduladha 1448 H', type: 'cuti_bersama' },
    { date: '2027-05-19', title: 'Cuti Bersama Hari Raya Waisak 2571 BE', type: 'cuti_bersama' },
    { date: '2027-05-20', title: 'Hari Raya Waisak 2571 BE', type: 'libur_nasional' },
    { date: '2027-06-01', title: 'Hari Lahir Pancasila', type: 'libur_nasional' },
    { date: '2027-06-06', title: '1 Muharam Tahun Baru Islam 1449 H', type: 'libur_nasional' },
    { date: '2027-08-15', title: 'Maulid Nabi Muhammad SAW 1449 H', type: 'libur_nasional' },
    { date: '2027-08-17', title: 'Hari Proklamasi Kemerdekaan RI ke-82', type: 'libur_nasional' },
    { date: '2027-12-24', title: 'Cuti Bersama Kelahiran Yesus Kristus (Natal)', type: 'cuti_bersama' },
    { date: '2027-12-25', title: 'Kelahiran Yesus Kristus (Hari Raya Natal)', type: 'libur_nasional' },
    { date: '2027-12-26', title: 'Isra Mikraj Nabi Muhammad SAW 1449 H', type: 'libur_nasional' },
  ],
};

/**
 * Hari Besar Nasional & Hari Besar Pendidikan Indonesia (Berulang setiap tahun)
 */
const RECURRING_HARI_BESAR: { mmdd: string; title: string; description: string }[] = [
  {
    mmdd: '04-21',
    title: 'Hari Kartini',
    description: 'Peringatan Hari Kelahiran R.A. Kartini & emansipasi pendidikan.',
  },
  {
    mmdd: '05-02',
    title: 'Hari Pendidikan Nasional (Hardiknas)',
    description: 'Peringatan Hari Pendidikan Nasional dan upacara bendera sekolah.',
  },
  {
    mmdd: '05-20',
    title: 'Hari Kebangkitan Nasional',
    description: 'Peringatan Kebangkitan Nasional Republik Indonesia.',
  },
  {
    mmdd: '07-23',
    title: 'Hari Anak Nasional',
    description: 'Peringatan Hari Anak Nasional & Sekolah Ramah Anak.',
  },
  {
    mmdd: '08-14',
    title: 'Hari Pramuka',
    description: 'Peringatan Hari Gerakan Pramuka Indonesia.',
  },
  {
    mmdd: '10-01',
    title: 'Hari Kesaktian Pancasila',
    description: 'Peringatan Hari Kesaktian Pancasila.',
  },
  {
    mmdd: '10-02',
    title: 'Hari Batik Nasional',
    description: 'Peringatan Hari Batik Nasional sebagai warisan budaya.',
  },
  {
    mmdd: '10-22',
    title: 'Hari Santri Nasional',
    description: 'Peringatan Hari Santri Nasional.',
  },
  {
    mmdd: '10-28',
    title: 'Hari Sumpah Pemuda',
    description: 'Peringatan Hari Sumpah Pemuda Indonesia.',
  },
  {
    mmdd: '11-10',
    title: 'Hari Pahlawan',
    description: 'Peringatan Hari Pahlawan Nasional.',
  },
  {
    mmdd: '11-25',
    title: 'Hari Guru Nasional & HUT PGRI',
    description: 'Peringatan Hari Guru Nasional dan apresiasi pendidik.',
  },
  {
    mmdd: '12-22',
    title: 'Hari Ibu Nasional',
    description: 'Peringatan Hari Ibu Indonesia.',
  },
];

// Fixed national holidays fallback for years outside 2025-2027
const FIXED_NATIONAL_HOLIDAYS: { mmdd: string; title: string }[] = [
  { mmdd: '01-01', title: 'Tahun Baru Masehi' },
  { mmdd: '05-01', title: 'Hari Buruh Internasional' },
  { mmdd: '06-01', title: 'Hari Lahir Pancasila' },
  { mmdd: '08-17', title: 'Hari Proklamasi Kemerdekaan RI' },
  { mmdd: '12-25', title: 'Kelahiran Yesus Kristus (Natal)' },
];

export function getSEBEventsForYear(
  year: number,
  options: {
    showLiburNasional?: boolean;
    showCutiBersama?: boolean;
    showHariBesar?: boolean;
  } = { showLiburNasional: true, showCutiBersama: true, showHariBesar: true }
): SEBEvent[] {
  const {
    showLiburNasional = true,
    showCutiBersama = true,
    showHariBesar = true,
  } = options;

  const events: SEBEvent[] = [];

  const yearSKB = SKB_HOLIDAYS_BY_YEAR[year];
  if (yearSKB) {
    for (const item of yearSKB) {
      if (item.type === 'libur_nasional' && !showLiburNasional) continue;
      if (item.type === 'cuti_bersama' && !showCutiBersama) continue;
      events.push({
        ...item,
        sourceLabel:
          item.type === 'cuti_bersama'
            ? 'Cuti Bersama (SKB 3 Menteri)'
            : 'Libur Nasional (SKB 3 Menteri)',
        description:
          item.type === 'cuti_bersama'
            ? 'Hari cuti bersama resmi pemerintah sesuai Surat Keputusan Bersama (SKB) 3 Menteri.'
            : 'Hari libur nasional resmi sesuai Surat Keputusan Bersama (SKB) 3 Menteri.',
      });
    }
  } else if (showLiburNasional) {
    for (const item of FIXED_NATIONAL_HOLIDAYS) {
      events.push({
        date: `${year}-${item.mmdd}`,
        title: item.title,
        type: 'libur_nasional',
        sourceLabel: 'Libur Nasional Tetap',
        description: 'Hari libur nasional tetap Republik Indonesia.',
      });
    }
  }

  if (showHariBesar) {
    for (const hb of RECURRING_HARI_BESAR) {
      events.push({
        date: `${year}-${hb.mmdd}`,
        title: hb.title,
        type: 'hari_besar',
        sourceLabel: 'Hari Besar Nasional & Pendidikan',
        description: hb.description,
      });
    }
  }

  return events;
}
