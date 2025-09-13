// Array kata yang akan ditampilkan bergantian
const words = [
  'Web Designer',
  'Web Developer',
  'Front End Developer',
  'Back End Developer',
  'UI/UX Designer'
];

const typedEl = document.getElementById('typed');
const typingSpeed = 80;     // kecepatan mengetik (ms per huruf)
const deletingSpeed = 40;   // kecepatan menghapus
const pauseBetween = 1500;  // jeda setelah kata selesai

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function tick() {
  const current = words[wordIndex];

  if (!isDeleting) {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(tick, pauseBetween);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex <= 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(tick, isDeleting ? deletingSpeed : typingSpeed);
}

// Jalankan typing effect setelah halaman selesai dimuat
document.addEventListener('DOMContentLoaded', tick);

// Update Current Time setiap detik
function updateTime() {
  const now = new Date();
  document.getElementById('currentTime').textContent = now.toString();
}
setInterval(updateTime, 1000);
updateTime();

// Form handling
document.getElementById('messageForm').addEventListener('submit', function(e){
  e.preventDefault();

  document.getElementById('prevNama').textContent = this.nama.value;
  document.getElementById('prevTgl').textContent = this.tgl.value;
  document.getElementById('prevGender').textContent = this.gender.value;
  document.getElementById('prevPesan').textContent = this.pesan.value;
});

