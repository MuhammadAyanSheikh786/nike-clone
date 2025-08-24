// Mobile nav
const openNav = document.getElementById('openNav');
const closeNav = document.getElementById('closeNav');
const nav = document.getElementById('nav');

openNav?.addEventListener('click', () => nav.classList.add('open'));
closeNav?.addEventListener('click', () => nav.classList.remove('open'));

// Close nav when clicking link (mobile)
nav?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => nav.classList.remove('open'));
});

// Search drawer
const searchBtn = document.getElementById('searchBtn');
const searchDrawer = document.getElementById('searchDrawer');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');

searchBtn?.addEventListener('click', () => {
  searchDrawer.classList.add('open');
  setTimeout(()=>searchInput?.focus(), 100);
});
searchClose?.addEventListener('click', () => searchDrawer.classList.remove('open'));
searchDrawer?.addEventListener('click', (e) => {
  if(e.target === searchDrawer) searchDrawer.classList.remove('open');
});

// Add to cart toast
const toast = document.getElementById('toast');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
let count = 0;

function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(()=> toast.classList.remove('show'), 1600);
}

document.querySelectorAll('.addToCart').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    count++;
    cartCount.textContent = count;
    showToast(`${btn.dataset.name} added to cart`);
  });
});

// Newsletter fake submit
document.getElementById('newsletterForm')?.addEventListener('submit', (e)=>{
  e.preventDefault();
  showToast('Subscribed! Welcome to the club.');
});
