// ---- Homepage featured carousel ----
(function () {
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  if (!track || !prevBtn || !nextBtn) return;

  function getStep() {
    const card = track.querySelector('.card');
    if (!card) return 300;
    const style = window.getComputedStyle(card);
    const gap = parseFloat(window.getComputedStyle(track).gap) || 24;
    return card.getBoundingClientRect().width + gap;
  }

  function updateButtons() {
    prevBtn.disabled = track.scrollLeft <= 4;
    nextBtn.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
  }

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -getStep(), behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: getStep(), behavior: 'smooth' });
  });
  track.addEventListener('scroll', updateButtons);
  window.addEventListener('resize', updateButtons);
  updateButtons();
})();

// ---- Products page search/filter ----
(function () {
  const searchInput = document.getElementById('productSearch');
  const cards = document.querySelectorAll('#productsGrid .card');
  const resultsCount = document.getElementById('resultsCount');
  if (!searchInput || cards.length === 0) return;

  function filterProducts() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const name = card.getAttribute('data-name') || '';
      const match = name.toLowerCase().includes(query);
      card.style.display = match ? '' : 'none';
      if (match) visibleCount++;
    });

    if (resultsCount) {
      resultsCount.textContent = query
        ? `${visibleCount} produit(s) trouvé(s) pour "${searchInput.value}"`
        : `${cards.length} produits au total`;
    }
  }

  searchInput.addEventListener('input', filterProducts);
  filterProducts();
})();
