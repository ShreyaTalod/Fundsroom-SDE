// assets/js/wishlist.js
// Simple client-side wishlist stored in localStorage - non-destructive integration

(function () {
  const STORAGE_KEY = 'palace_favs_v1';

  function readFavs() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch (e) { return []; }
  }

  function writeFavs(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function toggleFav(id) {
    const list = readFavs();
    const idx = list.indexOf(id);
    if (idx === -1) list.push(id);
    else list.splice(idx, 1);
    writeFavs(list);
    return list;
  }

  function isFav(id) {
    return readFavs().indexOf(id) !== -1;
  }

  function updateButtonUI(btn, favState) {
    if (!btn) return;
    if (favState) btn.classList.add('heart-active');
    else btn.classList.remove('heart-active');
    btn.setAttribute('aria-pressed', favState ? 'true' : 'false');
    btn.title = favState ? 'Remove from favourites' : 'Add to favourites';
  }

  function injectFavCountUI() {
    if (document.getElementById('palace-fav-count')) return;
    const header = document.querySelector('.header-lower .outer-box') || document.querySelector('.header-lower');
    if (!header) return;
    const container = document.createElement('div');
    container.id = 'palace-fav-count';
    container.innerHTML = '<a href="javascript:void(0)" id="palaceFavOpen" title="View favourites">❤ <span id="palaceFavNum">0</span></a>';
    header.appendChild(container);

    container.addEventListener('click', function () {
      const favs = readFavs();
      if (!favs || favs.length === 0) return alert('No favourites yet.');
      alert('Favourites (IDs):\n' + favs.join('\n'));
    });
  }

  function updateFavCount(n) {
    const el = document.getElementById('palaceFavNum');
    if (el) el.innerText = String(n);
  }

  function initWishlist() {
    const cards = document.querySelectorAll('[data-id]');
    cards.forEach(card => {
      const id = card.getAttribute('data-id');
      if (!id) return;
      const btn = card.querySelector('.js-wishlist-btn');
      if (!btn) return;

      updateButtonUI(btn, isFav(id));

      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const newList = toggleFav(id);
        const isNowFav = newList.indexOf(id) !== -1;
        updateButtonUI(btn, isNowFav);
        btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 200 });
        updateFavCount(newList.length);
      });
    });

    injectFavCountUI();
    updateFavCount(readFavs().length);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWishlist);
  } else {
    initWishlist();
  }
})();
