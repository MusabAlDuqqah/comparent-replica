// ============================================================
// COMPARENT REPLICA - Homepage JavaScript
// ============================================================

// Rotating hero text
const textItems = document.querySelectorAll('.text-item');
let currentIndex = 0;
if (textItems.length > 0) {
  setInterval(() => {
    textItems[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % textItems.length;
    textItems[currentIndex].classList.add('active');
  }, 2500);
}

// Populate featured companies carousel
function renderCarousel() {
  const carousel = document.getElementById('carousel');
  if (!carousel) return;

  // Pick top-rated companies for carousel
  const featured = top100Companies
    .filter(c => c.guestRating && c.guestRating >= 4.7)
    .sort((a, b) => (b.guestReviews || 0) - (a.guestReviews || 0))
    .slice(0, 16);

  carousel.innerHTML = featured.map(c => {
    const initials = c.name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
    const guestRating = c.guestRating ? `<span class="rating-badge rating-airbnb">★ ${c.guestRating}</span>` : '';
    const ownerRating = c.ownerRating ? `<span class="rating-badge rating-vrbo">♦ ${c.ownerRating}</span>` : '';
    const hqText = c.hq ? `<div class="company-location">📍 ${c.hq}</div>` : '';
    return `
      <div class="company-card" onclick="window.open('top100.html', '_blank')">
        <div class="company-score">#${c.rank}</div>
        <div class="company-avatar">${initials}</div>
        <div class="company-name">${c.name}</div>
        ${hqText}
        <div class="company-ratings">${guestRating}${ownerRating}</div>
        <div class="company-props">${c.properties.toLocaleString()} properties</div>
      </div>
    `;
  }).join('');
}

// FAQ Toggle
function toggleFaq(el) {
  const item = el.parentElement;
  item.classList.toggle('open');
}

// Initialize
renderCarousel();
