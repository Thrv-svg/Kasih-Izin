const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

function extractTokens(filename) {
  const buf = fs.readFileSync(filename);
  const str = buf.toString('binary');
  const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let m;
  const tokens = [];
  while ((m = streamRegex.exec(str)) !== null) {
    try {
      const dec = zlib.inflateSync(Buffer.from(m[1], 'binary')).toString('latin1');
      const tjRegex = /\[(.*?)\]\s*TJ/g;
      let tjMatch;
      while ((tjMatch = tjRegex.exec(dec)) !== null) {
        const parenRegex = /\((.*?)\)/g;
        let pMatch;
        let line = '';
        while ((pMatch = parenRegex.exec(tjMatch[1])) !== null) {
          line += pMatch[1];
        }
        if (line.trim()) tokens.push(line.trim().replace(/\\\\/g, ''));
      }
    } catch(e) {}
  }
  return tokens;
}

function getJenjangLabel(j) {
  switch(j) {
    case 9: return 'Jenjang 9 (Ahli Utama)';
    case 8: return 'Jenjang 8 (Ahli Madya)';
    case 7: return 'Jenjang 7 (Ahli Muda)';
    case 6: return 'Jenjang 6 (Teknisi / Analis)';
    case 5: return 'Jenjang 5 (Teknisi / Analis)';
    case 4: return 'Jenjang 4 (Teknisi / Terampil)';
    case 3: return 'Jenjang 3 (Operator / Terampil)';
    case 2: return 'Jenjang 2 (Operator)';
    case 1: return 'Jenjang 1 (Operator)';
    default: return `Jenjang ${j}`;
  }
}

function parseFile(filename, classification, categoryName, pdfFile, defaultCount) {
  const tokens = extractTokens(filename);
  const records = [];
  
  // Find all indices of single-digit tokens that represent jenjang
  const jenjangIndices = [];
  for (let i = 12; i < tokens.length; i++) {
    if (/^[1-9]$/.test(tokens[i])) {
      const prev = tokens[i-1] || '';
      const prev2 = tokens[i-2] || '';
      const prev3 = tokens[i-3] || '';
      if (
        prev.includes('Mandiri') || prev.includes('Sewaktu') || prev.includes('Luring') || 
        prev.includes('Daring') || prev.includes('Running') || 
        prev2.includes('Mandiri') || prev2.includes('Sewaktu') || prev2.includes('Running') ||
        prev3.includes('Mandiri') || prev3.includes('Sewaktu')
      ) {
        jenjangIndices.push(i);
      }
    }
  }

  for (let k = 0; k < jenjangIndices.length; k++) {
    const idx = jenjangIndices[k];
    const jenjang = parseInt(tokens[idx]);
    const nextIdx = (k < jenjangIndices.length - 1) ? jenjangIndices[k+1] : tokens.length;
    
    // Look backward for TUK and Title
    let p = idx - 1;
    let tuk = '';
    while (p >= 0 && (
      tokens[p] === 'Mandiri' || tokens[p] === 'Sewaktu' || tokens[p] === 'Mandiri /' || 
      tokens[p] === 'Running' || tokens[p].includes('Luring') || tokens[p].includes('Daring') || 
      tokens[p].includes('OBSERVASI') || tokens[p].includes('PORTOFOLIO') || tokens[p] === '/'
    )) {
      if (tokens[p].includes('Mandiri') || tokens[p].includes('Sewaktu') || tokens[p].includes('Luring') || tokens[p].includes('Daring')) {
        tuk = (tokens[p] + ' ' + tuk).trim();
      }
      p--;
    }
    
    const prevEduEnd = (k > 0) ? jenjangIndices[k-1] : 14;
    let titleTokens = [];
    while (p > prevEduEnd) {
      if (
        tokens[p].includes('Teknik') || tokens[p].includes('Jurusan') || 
        tokens[p].includes('Program Studi') || tokens[p].includes('Semua Program') || 
        tokens[p].includes('SKKNI') || tokens[p].includes('SMA') || tokens[p].includes('SMK') || 
        tokens[p].includes('D3') || tokens[p].includes('S1')
      ) {
        break;
      }
      titleTokens.unshift(tokens[p]);
      p--;
    }
    
    let eduTokens = [];
    let e = idx + 1;
    while (e < nextIdx) {
      if (e > idx + 1 && /^(Ahli|Manajer|Manager|Teknisi|Juru|Pelaksana|Inspektur|Tukang|Asisten|Koordinator|Kepala|Operator|Arsitek|Quantity|Surveyor|Drafter|Pengawas)/.test(tokens[e])) {
        break;
      }
      if (tokens[e].includes('SUBKLASIFIKASI') || tokens[e].includes('PUPR|LPJK')) break;
      eduTokens.push(tokens[e]);
      e++;
    }

    let rawTitle = titleTokens.join(' ').replace(/\\\\/g, '').replace(/\s+/g, ' ').trim();
    // Clean unwanted prefix if numbers
    rawTitle = rawTitle.replace(/^[\d\s*+DaringLuringSewaktuTambahaBiayaMandiri]+/, '').trim();
    if (rawTitle.startsWith('7') || rawTitle.startsWith('24') || rawTitle.startsWith('43') || rawTitle.startsWith('45') || rawTitle.startsWith('114') || rawTitle.startsWith('270')) {
      rawTitle = rawTitle.replace(/^\d+\s*/, '').trim();
    }
    
    let rawEdu = eduTokens.join(' ').replace(/\\\\/g, '').replace(/\s+/g, ' ').trim();
    if (!rawEdu) {
      rawEdu = 'Seluruh Jurusan/Program Studi Bidang Konstruksi & Teknik Terkait';
    }

    if (rawTitle && rawTitle.length > 2) {
      records.push({
        id: `${classification}-${k + 1}`,
        classification,
        categoryName,
        title: rawTitle,
        jenjang,
        jenjangLabel: getJenjangLabel(jenjang),
        tuk: tuk || 'Daring / Luring (Mandiri / Sewaktu)',
        metode: 'Observasi Portofolio / Uji Kompetensi',
        education: rawEdu,
        pdfUrl: `/docs/jabker/${pdfFile}`,
        pdfFileName: pdfFile
      });
    }
  }

  return records;
}

const fileConfigs = [
  { file: 'JABKER RUNING SIPIL .pdf', id: 'sipil', name: 'Sipil', pdf: 'jabker-sipil.pdf', count: 270 },
  { file: 'JABKER RUNING MEKANIKAL.pdf', id: 'mekanikal', name: 'Mekanikal', pdf: 'jabker-mekanikal.pdf', count: 114 },
  { file: 'JABKER RUNING MANAJEMEN.pdf', id: 'manajemen', name: 'Manajemen Konstruksi & K3', pdf: 'jabker-manajemen.pdf', count: 43 },
  { file: 'JABKER RUNING TATA LINGKUNGAN.pdf', id: 'tata-lingkungan', name: 'Tata Lingkungan', pdf: 'jabker-tata-lingkungan.pdf', count: 45 },
  { file: 'JABKER RUNING  Arsitektur Lanskap, Iluminasi dan Design Interior.pdf', id: 'lanskap-interior', name: 'Arsitektur Lanskap, Iluminasi & Interior', pdf: 'jabker-lanskap-interior.pdf', count: 24 },
  { file: 'JABKER RUNING ARSITEKTUR.pdf', id: 'arsitektur', name: 'Arsitektur', pdf: 'jabker-arsitektur.pdf', count: 7 },
  { file: 'JABKER RUNING Klasifikasi Sains Rekayasa Teknik.pdf', id: 'sains-rekayasa', name: 'Sains Rekayasa Teknik (BIM)', pdf: 'jabker-sains-rekayasa-teknik.pdf', count: 7 }
];

let allData = [];
for (const cfg of fileConfigs) {
  const parsed = parseFile(cfg.file, cfg.id, cfg.name, cfg.pdf, cfg.count);
  allData = allData.concat(parsed);
}

console.log('Total extracted:', allData.length);

const outputTs = `/**
 * Data Resmi Jabatan Kerja (JABKER Running) SKK Konstruksi LPJK - Kementerian PUPR & BNSP RI
 * Diambil langsung dari Berkas Resmi Peraturan LPJK No. 05/SE/SLPJ/2021
 */

export interface JabkerItem {
  id: string;
  classification: 'sipil' | 'mekanikal' | 'manajemen' | 'tata-lingkungan' | 'lanskap-interior' | 'arsitektur' | 'sains-rekayasa';
  categoryName: string;
  title: string;
  jenjang: number;
  jenjangLabel: string;
  tuk: string;
  metode: string;
  education: string;
  pdfUrl: string;
  pdfFileName: string;
}

export interface JabkerCategory {
  id: 'all' | 'sipil' | 'mekanikal' | 'manajemen' | 'tata-lingkungan' | 'lanskap-interior' | 'arsitektur' | 'sains-rekayasa';
  name: string;
  count: number;
  description: string;
  pdfUrl: string;
  pdfFileName: string;
}

export const JABKER_CATEGORIES: JabkerCategory[] = [
  {
    id: 'sipil',
    name: 'Sipil',
    count: ${allData.filter(x => x.classification === 'sipil').length},
    description: 'Struktur Bangunan Gedung, Jembatan, Jalan, Geoteknik, Sumber Daya Air, Bendungan, Terowongan, & Dermaga.',
    pdfUrl: '/docs/jabker/jabker-sipil.pdf',
    pdfFileName: 'jabker-sipil.pdf'
  },
  {
    id: 'mekanikal',
    name: 'Mekanikal',
    count: ${allData.filter(x => x.classification === 'mekanikal').length},
    description: 'Sistem Tata Udara (HVAC), Mekanikal Bangunan Gedung, Sistem Plumbing, Pemadam Kebakaran, & Instalasi Pipa Gas.',
    pdfUrl: '/docs/jabker/jabker-mekanikal.pdf',
    pdfFileName: 'jabker-mekanikal.pdf'
  },
  {
    id: 'manajemen',
    name: 'Manajemen & K3',
    count: ${allData.filter(x => x.classification === 'manajemen').length},
    description: 'Ahli K3 Konstruksi (Muda, Madya, Utama), Manajer Proyek Konstruksi, Quantity Surveyor, & Estimator Biaya.',
    pdfUrl: '/docs/jabker/jabker-manajemen.pdf',
    pdfFileName: 'jabker-manajemen.pdf'
  },
  {
    id: 'tata-lingkungan',
    name: 'Tata Lingkungan',
    count: ${allData.filter(x => x.classification === 'tata-lingkungan').length},
    description: 'Sistem Penyediaan Air Minum (SPAM), Penanggulangan Kehilangan Air, Pengolahan Air Limbah, & Penyehatan Lingkungan.',
    pdfUrl: '/docs/jabker/jabker-tata-lingkungan.pdf',
    pdfFileName: 'jabker-tata-lingkungan.pdf'
  },
  {
    id: 'lanskap-interior',
    name: 'Lanskap & Interior',
    count: ${allData.filter(x => x.classification === 'lanskap-interior').length},
    description: 'Perencana Ruang Terbuka Hijau (RTH), Perancang Lanskap, Desain Interior Gedung, & Iluminasi Pencahayaan.',
    pdfUrl: '/docs/jabker/jabker-lanskap-interior.pdf',
    pdfFileName: 'jabker-lanskap-interior.pdf'
  },
  {
    id: 'arsitektur',
    name: 'Arsitektur',
    count: ${allData.filter(x => x.classification === 'arsitektur').length},
    description: 'Arsitek Utama, Arsitek Madya, Asisten Arsitek berlisensi STRA/PPAR, & Juru Gambar Arsitektur.',
    pdfUrl: '/docs/jabker/jabker-arsitektur.pdf',
    pdfFileName: 'jabker-arsitektur.pdf'
  },
  {
    id: 'sains-rekayasa',
    name: 'Sains Rekayasa / BIM',
    count: ${allData.filter(x => x.classification === 'sains-rekayasa').length},
    description: 'Building Information Modeling (BIM Manager, Koordinator BIM, Modeller BIM Madya/Muda, & Juru Gambar BIM).',
    pdfUrl: '/docs/jabker/jabker-sains-rekayasa-teknik.pdf',
    pdfFileName: 'jabker-sains-rekayasa-teknik.pdf'
  }
];

export const JABKER_DATA: JabkerItem[] = ${JSON.stringify(allData, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, '../src/data/jabkerData.ts'), outputTs);
console.log('Saved to src/data/jabkerData.ts successfully!');
