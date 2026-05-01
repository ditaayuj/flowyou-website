'use strict';

const MBTI_META = {
  INTJ: { nick: 'The Architect',    group: 'analyst',  tagline: 'Visioner yang tenang dan penuh kedalaman',     emoji: '🖤' },
  INTP: { nick: 'The Logician',     group: 'analyst',  tagline: 'Pemikir bebas yang mencintai kompleksitas',    emoji: '💜' },
  ENTJ: { nick: 'The Commander',    group: 'analyst',  tagline: 'Pemimpin tegas yang berani dan ambisius',      emoji: '🌹' },
  ENTP: { nick: 'The Debater',      group: 'analyst',  tagline: 'Inovator liar yang penuh kejutan',             emoji: '🌺' },
  INFJ: { nick: 'The Advocate',     group: 'diplomat', tagline: 'Jiwa dalam yang bermakna dan tulus',           emoji: '🌸' },
  INFP: { nick: 'The Mediator',     group: 'diplomat', tagline: 'Pemimpi romantis yang penuh imajinasi',        emoji: '🌼' },
  ENFJ: { nick: 'The Protagonist',  group: 'diplomat', tagline: 'Matahari yang menghangatkan orang sekitar',    emoji: '🌻' },
  ENFP: { nick: 'The Campaigner',   group: 'diplomat', tagline: 'Jiwa bebas yang penuh energi dan warna',       emoji: '🌈' },
  ISTJ: { nick: 'The Logistician',  group: 'sentinel', tagline: 'Dapat diandalkan, klasik, dan berintegritas',  emoji: '🤍' },
  ISFJ: { nick: 'The Defender',     group: 'sentinel', tagline: 'Penjaga setia yang penuh kasih tulus',         emoji: '🌷' },
  ESTJ: { nick: 'The Executive',    group: 'sentinel', tagline: 'Tegas, efisien, berwibawa tanpa berlebihan',   emoji: '🌿' },
  ESFJ: { nick: 'The Consul',       group: 'sentinel', tagline: 'Hangat dan selalu hadir untuk semua orang',    emoji: '💐' },
  ISTP: { nick: 'The Virtuoso',     group: 'explorer', tagline: 'Praktis, cool, dan mandiri',                   emoji: '🌵' },
  ISFP: { nick: 'The Adventurer',   group: 'explorer', tagline: 'Seniman bebas dengan kepekaan estetika tinggi',emoji: '🎨' },
  ESTP: { nick: 'The Entrepreneur', group: 'explorer', tagline: 'Hidup di momen, bold, dan penuh energi',       emoji: '🔥' },
  ESFP: { nick: 'The Entertainer',  group: 'explorer', tagline: 'Selalu siap merayakan hidup sepenuhnya',       emoji: '🎉' },
};

const FLOWERS = [
  {
    id: 'red-rose', name: 'Mawar Merah', latin: 'Rosa × hybrida',
    emoji: '🌹', bg: '#fce4ec',
    meaning: 'Cinta terdalam & ketulusan hati',
    description: 'Mawar merah adalah simbol cinta paling universal. Warnanya yang kaya mencerminkan kedalaman emosi dan komitmen yang kuat — cocok untuk jiwa yang mencintai dengan sepenuh hati.',
    care: 'Ganti air setiap 2 hari. Potong batang miring 2cm. Jauhkan dari sinar matahari langsung.',
    mbti: ['INFJ','ISFJ','ENFJ','ESFJ','INFP'],
    moments: ['Valentine','Anniversary','Pernikahan','Ulang Tahun'],
    tags: ['Romantis','Klasik','Elegan'],
    rarity: 'common',
  },

  {
    id: 'white-rose', name: 'Mawar Putih', latin: 'Rosa × hybrida (alba)',
    emoji: '🤍', bg: '#f5f5f5',
    meaning: 'Kemurnian, ketulusan, awal baru',
    description: 'Mawar putih melambangkan kemurnian dan kepolosan. Sering hadir di momen sakral seperti pernikahan dan wisuda, membawa pesan ketulusan tanpa batas.',
    care: 'Hindari paparan panas berlebih. Tambahkan 1 sendok gula ke air vas.',
    mbti: ['ISTJ','ISFJ','INTJ','INFJ'],
    moments: ['Pernikahan','Wisuda','Belasungkawa'],
    tags: ['Murni','Sakral','Minimal'],
    rarity: 'common',
  },

  {
    id: 'peach-rose', name: 'Mawar Peach', latin: 'Rosa × hybrida (peach)',
    emoji: '🌸', bg: '#fff3e0',
    meaning: 'Rasa syukur, kehangatan, persahabatan',
    description: 'Mawar peach menyampaikan kehangatan yang tulus tanpa kesan romantis berlebihan. Pilihan sempurna untuk mengungkapkan rasa terima kasih dan apresiasi.',
    care: 'Tempatkan di ruangan ber-AC. Ganti air setiap 2 hari.',
    mbti: ['INFP','ESFJ','ENFP','ISFP'],
    moments: ['Ulang Tahun','Wisuda','Lainnya'],
    tags: ['Hangat','Syukur','Lembut'],
    rarity: 'common',
  },

  {
    id: 'peony', name: 'Peony Pink', latin: 'Paeonia lactiflora',
    emoji: '🌸', bg: '#fce4ec',
    meaning: 'Kemakmuran, keindahan, keberuntungan',
    description: 'Peony adalah ratu bunga — mewah, berlapis, dan tak tertandingi keindahannya. Melambangkan kemakmuran dan cinta yang subur. Jiwa yang dalam pasti terpesona olehnya.',
    care: 'Sangat sensitif terhadap panas. Simpan di tempat sejuk, jauh dari buah-buahan.',
    mbti: ['ISFJ','INFJ','ESFJ','INFP','ENFJ'],
    moments: ['Pernikahan','Valentine','Ulang Tahun','Anniversary'],
    tags: ['Mewah','Romantis','Berlapis'],
    rarity: 'rare',
  },

  {
    id: 'sunflower', name: 'Bunga Matahari', latin: 'Helianthus annuus',
    emoji: '🌻', bg: '#fff8e1',
    meaning: 'Optimisme, kesetiaan, semangat hidup',
    description: 'Bunga matahari selalu menghadap cahaya — simbol optimisme sejati. Cocok untuk jiwa-jiwa yang membawa kegembiraan ke mana pun mereka pergi.',
    care: 'Butuh banyak cahaya. Ganti air setiap hari karena batang cepat kotor.',
    mbti: ['ENFJ','ESFP','ENFP','ENTJ','ESTP'],
    moments: ['Wisuda','Ulang Tahun','Lainnya'],
    tags: ['Ceria','Cerah','Bersemangat'],
    rarity: 'common',
  },

  {
    id: 'white-lily', name: 'Lili Putih', latin: 'Lilium candidum',
    emoji: '💐', bg: '#f3e5f5',
    meaning: 'Kemurnian jiwa, keanggunan abadi',
    description: 'Lili putih bicara melalui keanggunannya yang tak perlu berteriak. Simbol kemuliaan dan ketenangan jiwa. Sangat cocok untuk tipe kepribadian yang dalam dan reflektif.',
    care: 'Buang benang sari (serbuk kuning) agar tidak ternoda. Tahan hingga 10 hari.',
    mbti: ['INTJ','INTP','ISTJ','INFJ'],
    moments: ['Pernikahan','Belasungkawa','Wisuda'],
    tags: ['Elegan','Murni','Tenang'],
    rarity: 'common',
  },

  {
    id: 'calla-lily', name: 'Kala Lili', latin: 'Zantedeschia aethiopica',
    emoji: '🤍', bg: '#eceff1',
    meaning: 'Keanggunan arsitektural, perubahan besar',
    description: 'Kala lili adalah bunga paling "didesain" di alam — garis sempurna, bentuk tegas. Mencerminkan kepribadian yang punya visi dan estetika tersendiri.',
    care: 'Jangan rendam batang terlalu dalam. Cukup 5cm air di vas.',
    mbti: ['INTJ','ENTJ','ISTP','ENTP'],
    moments: ['Pernikahan','Anniversary','Lainnya'],
    tags: ['Arsitektural','Tegas','Unik'],
    rarity: 'rare',
  },

  {
    id: 'lavender', name: 'Lavender', latin: 'Lavandula angustifolia',
    emoji: '💜', bg: '#ede7f6',
    meaning: 'Ketenangan, intuisi, kebijaksanaan tersembunyi',
    description: 'Lavender adalah bunga untuk jiwa yang tenang tapi dalam. Aromanya menenangkan, warnanya kontemplatif. Sempurna untuk tipe yang berpikir panjang sebelum berbicara.',
    care: 'Cocok dikeringkan — ikat dan gantung terbalik selama 2 minggu.',
    mbti: ['INTP','INFJ','INTJ','ISFP','INFP'],
    moments: ['Lainnya','Ulang Tahun'],
    tags: ['Tenang','Aromatik','Bisa Dikeringkan'],
    rarity: 'common',
  },

  {
    id: 'red-dahlia', name: 'Dahlia Merah', latin: 'Dahlia pinnata',
    emoji: '🌺', bg: '#ffebee',
    meaning: 'Kekuatan batin, ambisi, kegigihan',
    description: 'Dahlia merah adalah seruan kekuatan. Kelopak berlapis yang membentuk simetri sempurna mencerminkan jiwa yang kompleks namun punya arah yang jelas.',
    care: 'Sensitif — ganti air setiap hari. Jangan simpan di kulkas.',
    mbti: ['ENTJ','ESTP','ENFJ','ENTP'],
    moments: ['Ulang Tahun','Wisuda','Lainnya'],
    tags: ['Bold','Kuat','Dramatis'],
    rarity: 'common',
  },

  {
    id: 'blue-hydrangea', name: 'Hortensia Biru', latin: 'Hydrangea macrophylla',
    emoji: '💙', bg: '#e3f2fd',
    meaning: 'Kedalaman perasaan, dedikasi, pemahaman',
    description: 'Hortensia biru adalah bunga yang paling "jujur" dalam mengekspresikan emosi mendalam. Kluster kelopak kecil yang bersatu membentuk sesuatu yang besar — persis seperti cara tipe Diplomat membangun hubungan.',
    care: 'Sangat membutuhkan air — periksa vas setiap hari. Spray mist di kelopak.',
    mbti: ['INFJ','INFP','ISFJ','ENFJ'],
    moments: ['Valentine','Anniversary','Pernikahan'],
    tags: ['Dalam','Emosional','Lembut'],
    rarity: 'common',
  },

  {
    id: 'white-orchid', name: 'Anggrek Putih', latin: 'Phalaenopsis amabilis',
    emoji: '🌼', bg: '#f1f8e9',
    meaning: 'Keistimewaan, kebijaksanaan langka, keabadian',
    description: 'Anggrek adalah bunga untuk mereka yang tidak biasa. Tumbuh di tempat yang tidak terduga, mekar dengan cara yang unik — seperti kepribadian yang tidak mau dikotakkan.',
    care: 'Siram 1x seminggu. Jangan biarkan akar terendam. Butuh cahaya tidak langsung.',
    mbti: ['INTJ','INTP','ISTP','INFJ'],
    moments: ['Lainnya','Anniversary','Pernikahan'],
    tags: ['Langka','Unik','Eksklusif'],
    rarity: 'exotic',
  },

  {
    id: 'protea', name: 'Protea', latin: 'Protea cynaroides',
    emoji: '🌺', bg: '#fff3e0',
    meaning: 'Perubahan, keberanian, berpikir berbeda',
    description: 'Protea adalah bunga paling out-of-the-box di dunia — besar, berani, tidak seperti bunga lain. Cocok untuk jiwa yang tidak mau mengikuti arus dan selalu punya ide tak terduga.',
    care: 'Tahan lama — hingga 2 minggu. Bisa dikeringkan dengan sangat baik.',
    mbti: ['ENTP','ENFP','ESTP','ENTJ'],
    moments: ['Ulang Tahun','Lainnya'],
    tags: ['Berani','Unik','Tropis'],
    rarity: 'exotic',
  },

  {
    id: 'pink-tulip', name: 'Tulip Pink', latin: 'Tulipa gesneriana',
    emoji: '🌷', bg: '#fce4ec',
    meaning: 'Kasih sayang, kepedulian, perhatian tulus',
    description: 'Tulip pink berbicara dengan kelembutan. Tidak menyolok, tapi selalu meninggalkan kesan hangat. Bunga untuk mereka yang mencintai dengan cara yang penuh perhatian.',
    care: 'Tulip terus tumbuh setelah dipotong. Ganti air setiap hari.',
    mbti: ['ISFJ','ESFJ','INFP','ENFJ'],
    moments: ['Valentine','Ulang Tahun','Anniversary'],
    tags: ['Lembut','Perhatian','Musiman'],
    rarity: 'common',
  },

  {
    id: 'gerbera', name: 'Gerbera Ceria', latin: 'Gerbera jamesonii',
    emoji: '🌸', bg: '#fff9c4',
    meaning: 'Kegembiraan polos, semangat muda, keceriaan',
    description: 'Gerbera adalah senyum dalam bentuk bunga. Warnanya cerah, bentuknya terbuka lebar — bunga yang paling jujur mengekspresikan kebahagiaan.',
    care: 'Potong batang pendek saja — max 15cm agar air mudah naik.',
    mbti: ['ESFP','ENFP','ESFJ','ESTP'],
    moments: ['Ulang Tahun','Wisuda','Lainnya'],
    tags: ['Ceria','Warna-warni','Muda'],
    rarity: 'common',
  },

  {
    id: 'cosmos', name: 'Bunga Cosmos', latin: 'Cosmos bipinnatus',
    emoji: '🌸', bg: '#fdf2f8',
    meaning: 'Kebebasan jiwa, keseimbangan, kedamaian',
    description: 'Cosmos adalah bunga padang yang tumbuh bebas dan indah tanpa perlu diatur. Mencerminkan jiwa yang menemukan keindahan dalam kesederhanaan dan kebebasan.',
    care: 'Tahan 5-7 hari. Cocok untuk bouquet wildflower yang tidak kaku.',
    mbti: ['INFP','ISFP','ENFP','ISTP'],
    moments: ['Lainnya','Ulang Tahun'],
    tags: ['Bebas','Natural','Wildflower'],
    rarity: 'common',
  },

  {
    id: 'magnolia', name: 'Magnolia Putih', latin: 'Magnolia grandiflora',
    emoji: '🤍', bg: '#f9fbe7',
    meaning: 'Kemuliaan, ketekunan, keindahan yang abadi',
    description: 'Magnolia adalah salah satu bunga tertua di bumi — berevolusi sebelum lebah ada. Melambangkan sesuatu yang melampaui zamannya. Untuk jiwa yang punya visi jauh ke depan.',
    care: 'Sangat delicate. Pegang kelopak seminimal mungkin. Tahan 3-5 hari.',
    mbti: ['INFJ','INTJ','ENTJ','ISFJ'],
    moments: ['Pernikahan','Anniversary','Wisuda'],
    tags: ['Mulia','Langka','Abadi'],
    rarity: 'exotic',
  },

  {
    id: 'wildflower', name: 'Wildflower Mix', latin: 'Berbagai spesies',
    emoji: '🌼', bg: '#f9fbe7',
    meaning: 'Kebebasan, spontanitas, keindahan alami',
    description: 'Bukan satu bunga — tapi simfoni dari bunga-bunga liar yang tumbuh bebas. Mencerminkan jiwa yang tidak bisa dan tidak mau dikotak-kotakkan.',
    care: 'Setiap jenis punya ketahanan berbeda. Buang yang layu agar yang lain tetap segar.',
    mbti: ['INFP','ENFP','ISFP','ENTP'],
    moments: ['Ulang Tahun','Lainnya','Valentine'],
    tags: ['Natural','Spontan','Unik'],
    rarity: 'common',
  },


  {
    id: 'carnation', name: 'Anyelir Merah', latin: 'Dianthus caryophyllus',
    emoji: '🌺', bg: '#ffebee',
    meaning: 'Kekaguman, kesetiaan, cinta yang teguh',
    description: 'Anyelir merah adalah bunga yang tahan lama dan tetap setia — mencerminkan kepribadian yang dapat diandalkan, konsisten, dan penuh dedikasi.',
    care: 'Bunga paling tahan lama — bisa 2-3 minggu. Tambahkan sedikit gula ke air.',
    mbti: ['ISTJ','ESTJ','ISFJ','ESFJ'],
    moments: ['Anniversary','Ulang Tahun','Lainnya'],
    tags: ['Setia','Tahan Lama','Klasik'],
    rarity: 'common',
  },
];

const VALID_MBTI = Object.keys(MBTI_META);

const MOMENTS = [
  { value: 'Ulang Tahun', label: '🎂 Ulang Tahun' },
  { value: 'Pernikahan',  label: '💍 Pernikahan' },
  { value: 'Wisuda',      label: '🎓 Wisuda' },
  { value: 'Belasungkawa',label: '🤍 Belasungkawa' },
  { value: 'Valentine',   label: '💝 Valentine' },
  { value: 'Anniversary', label: '🌹 Anniversary' },
  { value: 'Lainnya',     label: '🌟 Lainnya' },
];

let state = {
  mbti: '',
  moment: '',
  activeFilter: 'all',
};

document.addEventListener('DOMContentLoaded', () => {

  buildMomentSelect();
  buildMbtiChips();
  readUrlParams();

  window.addEventListener('scroll', () => {
    document.querySelector('header')?.classList.toggle('scrolled', window.scrollY > 40);
  });

  const mbtiInput = document.getElementById('mbtiInput');
  mbtiInput?.addEventListener('input', () => {
    const v = mbtiInput.value.toUpperCase();
    mbtiInput.value = v;
    
    document.querySelectorAll('.chip').forEach(c => {
      c.classList.toggle('active', c.dataset.code === v);
    });

    if (v.length === 0) {
      mbtiInput.classList.remove('valid','invalid');
    } else if (VALID_MBTI.includes(v)) {
      mbtiInput.classList.add('valid');
      mbtiInput.classList.remove('invalid');
    } else if (v.length === 4) {
      mbtiInput.classList.add('invalid');
      mbtiInput.classList.remove('valid');
    } else {
      mbtiInput.classList.remove('valid','invalid');
    }
  });
});

function buildMomentSelect() {
  const sel = document.getElementById('momentSelect');
  if (!sel) return;
  MOMENTS.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m.value;
    opt.textContent = m.label;
    sel.appendChild(opt);
  });
}

function buildMbtiChips() {
  const container = document.getElementById('mbtiChipGroups');
  if (!container) return;

  const groups = {
    analyst:  ['INTJ','INTP','ENTJ','ENTP'],
    diplomat: ['INFJ','INFP','ENFJ','ENFP'],
    sentinel: ['ISTJ','ISFJ','ESTJ','ESFJ'],
    explorer: ['ISTP','ISFP','ESTP','ESFP'],
  };

  Object.entries(groups).forEach(([gKey, codes]) => {
    const row = document.createElement('div');
    row.className = 'mbti-qg-row';

    const label = document.createElement('div');
    label.className = `mbti-qg-row-label ${gKey}`;
    label.textContent = gKey.charAt(0).toUpperCase() + gKey.slice(1);
    row.appendChild(label);

    codes.forEach(code => {
      const chip = document.createElement('button');
      chip.className = 'chip';
      chip.dataset.code = code;
      chip.textContent = code;
      chip.addEventListener('click', () => selectMbtiChip(code));
      row.appendChild(chip);
    });

    container.appendChild(row);
  });
}

function readUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const mbti   = params.get('mbti')?.toUpperCase();
  const moment = params.get('moment');

  if (mbti && VALID_MBTI.includes(mbti)) {
    const input = document.getElementById('mbtiInput');
    if (input) {
      input.value = mbti;
      input.classList.add('valid');
    }

    setTimeout(() => {
      document.querySelectorAll('.chip').forEach(c => {
        c.classList.toggle('active', c.dataset.code === mbti);
      });
    }, 100);
    state.mbti = mbti;
  }

  if (moment) {
    const sel = document.getElementById('momentSelect');
    if (sel) sel.value = moment;
    state.moment = moment;
  }

  if (state.mbti) {
    showResults(state.mbti, state.moment);
  }
}

function selectMbtiChip(code) {
  const input = document.getElementById('mbtiInput');
  if (input) {
    input.value = code;
    input.classList.add('valid');
    input.classList.remove('invalid');
  }
  document.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('active', c.dataset.code === code);
  });
}

function doSearch() {
  const mbti   = document.getElementById('mbtiInput')?.value.trim().toUpperCase();
  const moment = document.getElementById('momentSelect')?.value || '';

  if (!mbti) {
    shakeField('mbtiField');
    return;
  }
  if (!VALID_MBTI.includes(mbti)) {
    shakeField('mbtiField');
    const input = document.getElementById('mbtiInput');
    if (input) { input.classList.add('invalid'); input.classList.remove('valid'); }
    showToast('Masukkan tipe MBTI yang valid (contoh: INFJ, ENTP)');
    return;
  }

  state.mbti   = mbti;
  state.moment = moment;
  state.activeFilter = 'all';

  // update URL without reload
  const params = new URLSearchParams({ mbti });
  if (moment) params.set('moment', moment);
  window.history.replaceState({}, '', `?${params.toString()}`);

  showResults(mbti, moment);
}

function showResults(mbti, moment) {
  const meta    = MBTI_META[mbti];
  const section = document.getElementById('resultSection');
  if (!section) return;

  // filter flowers
  let flowers = FLOWERS.filter(f => f.mbti.includes(mbti));
  if (moment) {
    // sort: moment-matching first, then others
    flowers = [
      ...flowers.filter(f => f.moments.includes(moment)),
      ...flowers.filter(f => !f.moments.includes(moment)),
    ];
  }
  const allTags = ['all', ...new Set(flowers.flatMap(f => f.tags))];

  section.innerHTML = `
    <div class="wrap">

      <div class="result-header">
        <div class="result-mbti-display">
          <div class="result-type-badge">${mbti}</div>
          <div class="result-type-info">
            <div class="result-type-nick">${meta.emoji} ${meta.nick}</div>
            <div class="result-type-tagline">"${meta.tagline}"</div>
          </div>
        </div>
        ${moment ? `<span class="result-moment-tag">${MOMENTS.find(m=>m.value===moment)?.label || moment}</span>` : ''}
      </div>

      <div class="filter-bar" id="filterBar">
        ${allTags.map(t => `
          <button class="filter-chip ${t==='all'?'on':''}" data-tag="${t}" onclick="setFilter(this,'${t}','${mbti}','${moment}')">
            ${t === 'all' ? `Semua (${flowers.length})` : t}
          </button>
        `).join('')}
      </div>

      <div class="flower-grid" id="flowerGrid">
        ${renderFlowerCards(flowers, mbti, moment)}
      </div>

      <div class="share-bar">
        <div class="share-bar-text">
          <h4>Bagikan hasil rekomendasimu 🌸</h4>
          <p>Generate kartu visual estetik untuk Instagram Stories</p>
        </div>
        <div class="share-bar-actions">
          <button class="btn btn-pri" onclick="generateShareCard('${mbti}')">
            <i class="fa-solid fa-share-nodes"></i> Buat Share Card
          </button>
          <a href="florist.html?mbti=${mbti}" class="btn btn-sec">
            <i class="fa-solid fa-map-location-dot"></i> Cari Florist
          </a>
        </div>
      </div>

    </div>
  `;

  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderFlowerCards(flowers, mbti, moment) {
  if (flowers.length === 0) {
    return `<div class="empty-state">
      <div class="emoji">🌱</div>
      <h3>Belum ada bunga dengan filter ini</h3>
      <p>Coba hapus filter untuk melihat lebih banyak pilihan</p>
    </div>`;
  }

  return flowers.map((f, i) => {
    const isMomentMatch = moment && f.moments.includes(moment);
    const isExotic = f.rarity === 'exotic';

    return `
      <div class="flower-card" style="animation-delay:${i*0.06}s"
           onclick="location.href='flower-detail.html?flower=${f.id}&mbti=${mbti}'">

        <div class="flower-visual" style="background:${f.bg}">
          <div class="flower-badges">
            ${isMomentMatch ? `<span class="badge badge-moment">${MOMENTS.find(m=>m.value===moment)?.label?.split(' ')[0] || moment}</span>` : ''}
            ${isExotic ? `<span class="badge badge-rare">✦ Langka</span>` : ''}
          </div>
          <span>${f.emoji}</span>
        </div>

        <div class="flower-body">
          <div class="flower-name">${f.name}</div>
          <div class="flower-latin">${f.latin}</div>
          <div class="flower-meaning">${f.meaning}</div>
          <div class="flower-tags">
            ${f.tags.map(t => `<span class="flower-tag">${t}</span>`).join('')}
          </div>
          <div class="flower-footer">
            <div class="flower-match">
              <div class="match-dot"></div>
              Cocok untuk ${mbti}
            </div>
            <a class="flower-detail-link" href="flower-detail.html?flower=${f.id}&mbti=${mbti}">
              Detail <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* ── SET FILTER ── */
function setFilter(btn, tag, mbti, moment) {
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('on'));
  btn.classList.add('on');
  state.activeFilter = tag;

  let flowers = FLOWERS.filter(f => f.mbti.includes(mbti));
  if (moment) {
    flowers = [
      ...flowers.filter(f => f.moments.includes(moment)),
      ...flowers.filter(f => !f.moments.includes(moment)),
    ];
  }
  if (tag !== 'all') {
    flowers = flowers.filter(f => f.tags.includes(tag));
  }

  const grid = document.getElementById('flowerGrid');
  if (grid) grid.innerHTML = renderFlowerCards(flowers, mbti, moment);
}

function generateShareCard(mbti) {
  alert(`Share card untuk ${mbti} akan segera hadir! 🌸`);
}

/* ── HELPERS ── */
function shakeField(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
  setTimeout(() => el.classList.remove('shake'), 400);
}

function showToast(msg) {
  const existing = document.querySelector('.toast-msg');
  if (existing) existing.remove();

  const t = document.createElement('div');
  t.className = 'toast-msg';
  t.style.cssText = `
    position:fixed; top:80px; right:20px; z-index:9999;
    background:#ffebee; color:#c0392b;
    border:1.5px solid #ffcdd2; border-radius:12px;
    padding:12px 20px; font-size:13px; font-weight:600;
    animation:slideIn .3s ease;
    box-shadow: 0 4px 16px rgba(0,0,0,.1);
  `;
  t.innerHTML = `<i class="fa-solid fa-circle-exclamation" style="margin-right:7px"></i>${msg}`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}