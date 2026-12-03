'use strict';

// All interactions are local: this site works by opening index.html directly.
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Buka navigasi');
  navigation.classList.remove('is-open');
}
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
  navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header')) closeMenu();
});

const creatures = {
  gupala: { name: 'Gupala', type: 'ARCA PENJAGA', text: 'Sosok penjaga berwujud arca batu. Tubuh kokoh, ornamen berukir, dan gada besar membuat kehadirannya sulit diabaikan di dunia Rakshaka.', note: 'Batu yang diam belum tentu tak bernyawa.' },
  kuntilanak: { name: 'Kuntilanak', type: 'SOSOK DALAM KELAM', text: 'Rambut panjang dan gaun putih menjadi siluet yang begitu dikenal. Dalam dunia Rakshaka, sosok ini melayang dengan gerakan yang tenang sekaligus mengusik.', note: 'Yang melayang dalam sunyi menyimpan misteri.' },
  banaspati: { name: 'Banaspati', type: 'NYALA MISTERIUS', text: 'Wujud tengkorak yang diselimuti kobaran api. Warna merah dan jingga menyala membuat Banaspati tampil mencolok di antara makhluk dalam dunia Rakshaka.', note: 'Tidak semua cahaya menuntunmu pulang.' },
  nyi: { name: 'Nyi Roro Kidul', type: 'SOSOK DARI LAUT SELATAN', text: 'Busana hijau, mahkota, dan aura yang anggun membentuk interpretasi Nyi Roro Kidul dalam dunia Rakshaka. Sebuah sosok legenda dengan pesona yang tak mudah dilupakan.', note: 'Di balik tenangnya laut, ada kisah yang dalam.' }
};
document.querySelectorAll('[data-creature]').forEach(button => {
  button.addEventListener('click', () => {
    const key = button.dataset.creature;
    const creature = creatures[key];
    document.querySelectorAll('[data-creature]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const sprite = document.querySelector('#creature-sprite');
    sprite.className = `creature-sprite sprite-${key}`;
    sprite.setAttribute('aria-label', `Sprite ${creature.name}`);
    document.querySelector('#creature-type').textContent = creature.type;
    document.querySelector('#creature-name').textContent = creature.name;
    document.querySelector('#creature-text').textContent = creature.text;
    document.querySelector('#creature-note').textContent = creature.note;
  });
});

const relics = {
  keris: { name: 'Keris Mpu Gandring', type: 'SENJATA · KOLEKSI PUSAKA', text: 'Bilah berlekuk dengan gagang berwarna emas. Keris Mpu Gandring menjadi salah satu pusaka yang dihadirkan dalam koleksi visual Legend of Rakshaka.' },
  kujang: { name: 'Kujang Pusaka', type: 'SENJATA · KOLEKSI PUSAKA', text: 'Lengkung bilah yang khas memberi Kujang Pusaka siluet yang mudah dikenali. Detailnya diterjemahkan ke dalam pixel art untuk dunia Rakshaka.' },
  zirah: { name: 'Zirah Antakusuma', type: 'PELINDUNG · KOLEKSI PUSAKA', text: 'Zirah dengan ornamen keemasan yang memberi kesan gagah. Antakusuma hadir sebagai salah satu rancangan perlengkapan dalam koleksi pusaka Rakshaka.' },
  jimat: { name: 'Jimat Kalimasada', type: 'JIMAT · KOLEKSI PUSAKA', text: 'Sebuah pusaka kecil dengan kesan sakral. Jimat Kalimasada melengkapi ragam benda penuh kisah yang diperkenalkan dalam dunia Rakshaka.' },
  selendang: { name: 'Selendang Bidadari', type: 'PUSAKA · KOLEKSI PUSAKA', text: 'Lembut dan berwarna cerah, Selendang Bidadari membawa sentuhan berbeda di antara bilah dan zirah. Lihat detail bentuknya dalam ilustrasi pixel art ini.' },
  tirta: { name: 'Air Tirta Amerta', type: 'BEKAL · KOLEKSI PUSAKA', text: 'Wadah berhias yang menyimpan Air Tirta Amerta. Sebuah interpretasi visual benda legenda dalam koleksi dunia Rakshaka.' }
};
const worlds = {
  night: { name: 'Malam di Tanah Legenda', text: 'Pepohonan, siluet candi, dan cahaya kecil di bawah langit malam. Komposisi ini menggunakan latar menu utama game untuk memperkenalkan suasana Legend of Rakshaka.', layers: ['night-image'] },
  coast: { name: 'Pesisir yang Menyimpan Rahasia', text: 'Lapisan langit, laut, dan lingkungan pesisir membangun suasana tepi pantai. Pratinjau ini disusun dari aset lingkungan game, bukan rekaman gameplay.', layers: ['coast-layer-1', 'coast-layer-2', 'coast-layer-3', 'coast-layer-4'] }
};
const dialog = document.querySelector('#detail-dialog');
const dialogArt = document.querySelector('#dialog-art');
let lastDialogTrigger;
function openDetail(trigger, title, label, description) {
  lastDialogTrigger = trigger;
  document.querySelector('#dialog-title').textContent = title;
  document.querySelector('#dialog-label').textContent = label;
  document.querySelector('#dialog-description').textContent = description;
  dialog.showModal();
  document.body.classList.add('modal-open');
}
document.querySelectorAll('[data-relic]').forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.relic;
  const relic = relics[key];
  const img = document.createElement('img');
  img.src = `assets/${key}.png`;
  img.alt = relic.name;
  dialogArt.className = 'dialog-art relic-art';
  dialogArt.replaceChildren(img);
  openDetail(button, relic.name, relic.type, relic.text);
}));
document.querySelectorAll('[data-world]').forEach(button => button.addEventListener('click', () => {
  const world = worlds[button.dataset.world];
  dialogArt.className = 'dialog-art';
  dialogArt.replaceChildren();
  dialogArt.setAttribute('role', 'img');
  dialogArt.setAttribute('aria-label', world.name);
  world.layers.forEach(className => {
    const layer = document.createElement('div');
    layer.className = `world-image ${className}`;
    dialogArt.append(layer);
  });
  openDetail(button, world.name, 'GALERI LINGKUNGAN', world.text);
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  dialogArt.removeAttribute('role');
  dialogArt.removeAttribute('aria-label');
  lastDialogTrigger?.focus({ preventScroll: true });
});

const music = document.querySelector('#background-music');
const soundToggle = document.querySelector('#sound-toggle');
music.volume = 0.3;
function updateMusicButton() {
  const playing = !music.paused;
  soundToggle.setAttribute('aria-pressed', String(playing));
  soundToggle.setAttribute('aria-label', playing ? 'Matikan musik latar' : 'Nyalakan musik latar');
  document.querySelector('#sound-label').textContent = playing ? 'Musik: hidup' : 'Musik: mati';
}
soundToggle.addEventListener('click', async () => {
  soundToggle.disabled = true;
  try {
    if (music.paused) await music.play();
    else music.pause();
    document.querySelector('#audio-status').textContent = '';
  } catch {
    document.querySelector('#audio-status').textContent = 'Musik belum dapat diputar. Silakan coba lagi.';
    document.querySelector('#sound-label').textContent = 'Coba musik lagi';
  } finally {
    soundToggle.disabled = false;
  }
});
music.addEventListener('play', updateMusicButton);
music.addEventListener('pause', updateMusicButton);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) music.pause();
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll('a').forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -50% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const scrollReveal = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      if (!target.matches(':focus-within')) target.classList.add('scroll-enter');
      scrollReveal.unobserve(target);
    }
  }, { rootMargin: '0px 0px 24px' });

  const revealTargets = [
    '.development-note', '.about-copy', '.character-scene',
    '.section-heading', '.world-card', '.asset-caption',
    '.creature-stage', '.creature-info', '.collection-note', '.relic-card',
    '.closing > *', 'footer > *'
  ];

  document.querySelectorAll(revealTargets.join(', ')).forEach(target => scrollReveal.observe(target));
}


// The decorative layer belongs to the full document and scrolls with its content.
// CSS handles motion; no animation loop or scroll listener is needed.
const fireflyLayer = document.querySelector('.fireflies');
if (fireflyLayer) {
  const particles = document.createDocumentFragment();
  const particleCount = 280;
  for (let index = 0; index < particleCount; index += 1) {
    const firefly = document.createElement('i');
    firefly.className = 'firefly';
    firefly.style.setProperty('--x', `${2 + Math.random() * 96}%`);
    firefly.style.setProperty('--y', `${((index + Math.random()) / particleCount) * 100}%`);
    firefly.style.setProperty('--size', `${2 + Math.random() * 2}px`);
    firefly.style.setProperty('--drift-x', `${Math.random() * 100 - 50}px`);
    firefly.style.setProperty('--drift-y', `${-30 - Math.random() * 70}px`);
    firefly.style.setProperty('--duration', `${10 + Math.random() * 14}s`);
    firefly.style.setProperty('--delay', `${-Math.random() * 24}s`);
    firefly.style.setProperty('--glow-duration', `${3 + Math.random() * 4}s`);
    particles.append(firefly);
  }
  fireflyLayer.append(particles);
  const updateFireflies = () => {
    fireflyLayer.classList.toggle('is-paused', document.hidden);
  };
  document.addEventListener('visibilitychange', updateFireflies);
  updateFireflies();
}
