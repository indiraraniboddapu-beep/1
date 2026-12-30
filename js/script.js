const WHATSAPP_NUMBER = '91XXXXXXXXXX';

const products = [
  { name:'Mango Pickle', category:'veg', best:true, desc:'Classic Andhra-style mango pickle with a bright, spicy finish.', image:'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=82' },
  { name:'Gongura Pickle', category:'veg', best:true, desc:'Tangy gongura leaves blended with traditional Andhra spices.', image:'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=700&q=82' },
  { name:'Lemon Pickle', category:'veg', best:false, desc:'Zesty lemon pieces slow-seasoned for a deep, savoury flavour.', image:'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=82' },
  { name:'Tomato Pickle', category:'veg', best:false, desc:'A rich tomato pickle with roasted spices and Andhra warmth.', image:'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=700&q=82' },
  { name:'Amla Pickle', category:'veg', best:false, desc:'Fresh amla prepared in a balanced, aromatic spice blend.', image:'https://images.unsplash.com/photo-1596450514735-111aade0c3de?auto=format&fit=crop&w=700&q=82' },
  { name:'Mixed Vegetable Pickle', category:'veg', best:false, desc:'A colourful medley of vegetables with bold Andhra seasoning.', image:'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=700&q=82' },
  { name:'Chicken Pickle', category:'nonveg', best:true, desc:'Tender chicken cooked with fiery spices and aromatic ingredients.', image:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=82' },
  { name:'Boneless Chicken Pickle', category:'nonveg', best:false, desc:'Juicy boneless chicken pieces in a rich, traditional pickle masala.', image:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=82' },
  { name:'Mutton Pickle', category:'nonveg', best:false, desc:'Slow-cooked mutton combined with a robust homemade spice mix.', image:'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=82' },
  { name:'Prawn Pickle', category:'nonveg', best:false, desc:'Coastal-style prawn pickle with chilli, garlic and tangy notes.', image:'https://images.unsplash.com/photo-1565689478171-8ac4b5d2c6f8?auto=format&fit=crop&w=700&q=82' },
  { name:'Kandi Podi', category:'powders', best:true, desc:'A comforting lentil powder with chilli, garlic and sesame notes.', image:'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=82' },
  { name:'Karivepaku Podi', category:'powders', best:false, desc:'Fragrant curry leaf powder with a savoury, earthy flavour.', image:'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=82' },
  { name:'Idli Karam Podi', category:'powders', best:true, desc:'Spicy, aromatic podi perfect for idli and crispy dosas.', image:'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=700&q=82' },
  { name:'Murukulu', category:'snacks', best:true, desc:'Crispy, crunchy rice flour spirals seasoned with ajwain and sesame.', image:'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=82' },
  { name:'Chekkalu', category:'snacks', best:false, desc:'Traditional crispy rice snacks with peanuts and aromatic spices.', image:'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=700&q=82' },
  { name:'Boondi', category:'snacks', best:false, desc:'Light, crisp gram-flour pearls for snacking or festive meals.', image:'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=700&q=82' },
  { name:'Mixture', category:'snacks', best:false, desc:'A crunchy blend of sev, peanuts and savoury traditional snacks.', image:'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=82' },
  { name:'Gavvalu', category:'snacks', best:false, desc:'Sweet and crisp shell-shaped traditional Andhra snack.', image:'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=700&q=82' }
];

const grid = document.getElementById('product-grid');
const emptyState = document.getElementById('empty-state');
let activeCategory = 'all';

function createProductCard(product) {
  return `<article class="product-card" data-category="${product.category}" data-name="${product.name.toLowerCase()}">
    <div class="product-image">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      ${product.best ? '<span class="product-tag">Best Seller</span>' : ''}
    </div>
    <div class="product-body">
      <h3>${product.name}</h3>
      <p>${product.desc}</p>
      <div class="product-meta">
        <div class="price">₹ Ask <small>for price</small></div>
        <select class="qty-select" aria-label="${product.name} quantity">
          <option value="250 g">250 g</option>
          <option value="500 g" selected>500 g</option>
          <option value="1 kg">1 kg</option>
        </select>
      </div>
      <button class="order-btn" type="button" data-product="${product.name}"><i class="fa-brands fa-whatsapp"></i> Order on WhatsApp</button>
    </div>
  </article>`;
}

function renderProducts(category = 'all', query = '') {
  activeCategory = category;
  const normalized = query.trim().toLower();
  const filtered = products.filter(product => {
    const categoryMatch = category === 'all' || category === 'bestseller'
      ? (category === 'bestseller' ? product.best : true)
      : product.category === category;
    const searchMatch = !normalized || `${product.name} ${product.desc} ${product.category}`.toLower().includes(normalized);
    return categoryMatch && searchMatch;
  });
  grid.innerHTML = filtered.map(createProductCard).join('');
  emptyState.style.display = filtered.length ? 'none' : 'block';
  bindOrderButtons();
}

function bindOrderButtons() {
  document.querySelectorAll('.order-btn').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.product-card');
      const quantity = card.querySelector('.qty-select').value;
      const product = button.dataset.product;
      const message = `Hello JIA Pickles & Snacks, I want to order ${product}, ${quantity}. Please confirm price and delivery charges.`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    });
  });
}

document.querySelectorAll('[data-category]').forEach(button => {
  if (!button.classList.contains('category-card') && !button.closest('#product-filters')) return;
  button.addEventListener('click', () => {
    const category = button.dataset.category;
    document.querySelectorAll('.category-card').forEach(card => card.classList.toggle('active', card.dataset.category === category));
    document.querySelectorAll('#product-filters button').forEach(filter => filter.classList.toggle('active', filter.dataset.category === category));
    renderProducts(category, document.getElementById('product-search').value);
  });
});

document.querySelectorAll('[data-filter-link]').forEach(link => {
  link.addEventListener('click', () => {
    const category = link.dataset.filterLink;
    document.querySelectorAll('#product-filters button').forEach(filter => filter.classList.toggle('active', filter.dataset.category === category));
    renderProducts(category);
  });
});

const searchPanel = document.getElementById('search-panel');
document.getElementById('search-toggle').addEventListener('click', () => {
  searchPanel.classList.add('open');
  document.getElementById('product-search').focus();
});
document.getElementById('search-close').addEventListener('click', () => {
  searchPanel.classList.remove('open');
  document.getElementById('product-search').value = '';
  renderProducts(activeCategory);
});
document.getElementById('product-search').addEventListener('input', event => renderProducts(activeCategory, event.target.value));

const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 20);
}, { passive:true });

document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Hello JIA Pickles & Snacks, my name is ${data.get('name')}. Phone: ${data.get('phone')}. I would like to ask: ${data.get('message')}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

document.getElementById('year').textContent = new Date().getFullYear();
renderProducts();
