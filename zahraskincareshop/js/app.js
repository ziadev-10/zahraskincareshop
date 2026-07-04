const svgImg=(bg,text)=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' rx='24' fill='${bg}'/><text x='50%' y='52%' text-anchor='middle' font-size='36' fill='white' font-family='Arial'>${text}</text></svg>`);
const PRODUCTS = [
  {
    id: 1,
    name: 'Pure Glow Cleanser',
    price: 59000,
    cat: 'Cleanser',
    img: './img/p1.png',
    desc: 'Membersihkan tanpa membuat kulit kering. Cocok untuk semua jenis kulit.'
  },
  {
    id: 2,
    name: 'Hydra Balance Toner',
    price: 52000,
    cat: 'Toner',
    img: './img/p2.png',
    desc: 'Menenangkan dan menyeimbangkan pH kulit dengan chamomile.'
  },
  {
    id: 3,
    name: 'Vitamin C Bright Serum',
    price: 99000,
    cat: 'Serum',
    img: './img/p3.png',
    desc: 'Mencerahkan dan menyamarkan noda hitam dengan 10% Vit-C.'
  },
  {
    id: 4,
    name: 'Niacinamide Pore Serum',
    price: 105000,
    cat: 'Serum',
    img: './img/p4.png',
    desc: 'Mengecilkan pori dan kontrol minyak. 5% Niacinamide.'
  },
  {
    id: 5,
    name: 'Aqua Lock Moist',
    price: 76000,
    cat: 'Moisturizer',
    img: './img/p5.png',
    desc: 'Krim ringan melembapkan 24 jam tanpa rasa lengket.'
  },
  {
    id: 6,
    name: 'Sunscreen SPF50+',
    price: 88000,
    cat: 'Moisturizer',
    img: './img/p6.png',
    desc: 'Perlindungan optimal UVA/UVB, no whitecast.'
  }
];
const rupiah=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
const $=sel=>document.querySelector(sel);
const $$=sel=>document.querySelectorAll(sel);
const state={route:'home',cart:JSON.parse(localStorage.getItem('zahra_cart')||'[]'),viewing:null};
function saveCart(){localStorage.setItem('zahra_cart',JSON.stringify(state.cart));updateCartBadge();}
function updateCartBadge(){$('#cart-badge').textContent=state.cart.reduce((a,i)=>a+i.qty,0);}
function show(route){state.route=route;['home','catalog','cart','profile'].forEach(r=>{const scr=$('#screen-'+r);if(scr){scr.classList.toggle('hidden',r!==route);}});$$('.tab').forEach(b=>{b.classList.toggle('text-rose-700',b.dataset.route===route);});if(route==='catalog')renderCatalog(PRODUCTS);if(route==='cart')renderCart();}
$$('[data-route="home"]').forEach(b=>b.addEventListener('click',()=>show('home')));
$$('[data-route="catalog"]').forEach(b=>b.addEventListener('click',()=>show('catalog')));
$$('[data-route="cart"]').forEach(b=>b.addEventListener('click',()=>show('cart')));
$$('[data-route="profile"]').forEach(b=>b.addEventListener('click',()=>show('profile')));
$('#open-cart').addEventListener('click',()=>show('cart'));
function renderFeatured(){const wrap=$('#featured');wrap.innerHTML='';PRODUCTS.slice(0,4).forEach(p=>{const el=document.createElement('div');el.className='min-w-[160px] bg-white border border-rose-100 rounded-2xl p-3';el.innerHTML=`
  <div class="h-28 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center mb-2">
    <img src="${p.img}" alt="${p.name}" class="h-24 object-contain" />
  </div>
  <div class="text-sm font-semibold line-clamp-2">${p.name}</div>
  <div class="text-rose-600 text-sm">${rupiah(p.price)}</div>
  <button class="mt-2 bg-rose-600 text-white px-3 py-1.5 rounded-lg w-full">Detail</button>`;
  el.querySelector('button').addEventListener('click',()=>openModal(p));
  wrap.appendChild(el);
});}
function renderCatalog(list){const grid=$('#catalog-list');grid.innerHTML='';list.forEach(p=>{const card=document.createElement('div');card.className='bg-white border border-rose-100 rounded-2xl p-3';card.innerHTML=`
  <div class="h-32 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center mb-2">
    <img src="${p.img}" alt="${p.name}" class="h-28 object-contain" />
  </div>
  <div class="text-sm font-semibold line-clamp-2 min-h-[40px]">${p.name}</div>
  <div class="text-rose-600 text-sm">${rupiah(p.price)}</div>
  <div class="flex gap-2 mt-2">
    <button class="flex-1 bg-rose-600 text-white px-2 py-1.5 rounded-lg">Tambah</button>
    <button class="px-2 py-1.5 rounded-lg border border-rose-200">Detail</button>
  </div>`;
  card.querySelector('button').addEventListener('click',()=>addToCart(p));
  card.querySelectorAll('button')[1].addEventListener('click',()=>openModal(p));
  grid.appendChild(card);
});}
$('#search').addEventListener('input',e=>{const q=e.target.value.toLowerCase();const filtered=PRODUCTS.filter(p=>p.name.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q));renderCatalog(filtered);});
$('#clear-search').addEventListener('click',()=>{$('#search').value='';renderCatalog(PRODUCTS);});
$$('.cat-btn').forEach(btn=>btn.addEventListener('click',()=>{const cat=btn.dataset.cat;show('catalog');$('#search').value=cat;const filtered=PRODUCTS.filter(p=>p.cat===cat);renderCatalog(filtered);}));
function openModal(p){state.viewing=p;$('#modal-img').src=p.img;$('#modal-name').textContent=p.name;$('#modal-price').textContent=rupiah(p.price);$('#modal-desc').textContent=p.desc;$('#modal').classList.remove('hidden');$('#modal').classList.add('flex');}
$('#modal-close').addEventListener('click',()=>{$('#modal').classList.add('hidden');$('#modal').classList.remove('flex');});
$('#modal-add').addEventListener('click',()=>{if(state.viewing) addToCart(state.viewing);$('#modal-close').click();});
function addToCart(p){const found=state.cart.find(i=>i.id===p.id);if(found)found.qty+=1;else state.cart.push({id:p.id,name:p.name,price:p.price,img:p.img,qty:1});saveCart();renderCart();}
function changeQty(id,delta){const item=state.cart.find(i=>i.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)state.cart=state.cart.filter(i=>i.id!==id);saveCart();renderCart();}
function renderCart(){const list=$('#cart-items');const empty=$('#cart-empty');const totalEl=$('#cart-total');const btn=$('#checkout-btn');list.innerHTML='';if(state.cart.length===0){empty.classList.remove('hidden');btn.disabled=true;totalEl.textContent=rupiah(0);return;}empty.classList.add('hidden');btn.disabled=false;let total=0;state.cart.forEach(i=>{total+=i.price*i.qty;const row=document.createElement('div');row.className='flex gap-3 items-center bg-white border border-rose-100 rounded-2xl p-3';row.innerHTML=`
  <img src="${i.img}" alt="${i.name}" class="w-16 h-16 rounded-xl object-contain bg-rose-50 border border-rose-100"/>
  <div class="flex-1">
    <div class="text-sm font-semibold">${i.name}</div>
    <div class="text-rose-600 text-sm">${rupiah(i.price)}</div>
  </div>
  <div class="flex items-center gap-2">
    <button class="w-8 h-8 rounded-lg border border-rose-200">-</button>
    <div class="w-6 text-center">${i.qty}</div>
    <button class="w-8 h-8 rounded-lg border border-rose-200">+</button>
  </div>`;
  const [minus,plus]=row.querySelectorAll('button');minus.addEventListener('click',()=>changeQty(i.id,-1));plus.addEventListener('click',()=>changeQty(i.id,1));list.appendChild(row);});totalEl.textContent=rupiah(total);}
$('#checkout-btn').addEventListener('click',()=>{const total=state.cart.reduce((a,i)=>a+i.price*i.qty,0);alert(`Terima kasih! Pesanan kamu berhasil dibuat.\nTotal: ${rupiah(total)}\n(Khusus demo, tidak ada pembayaran nyata.)`);state.cart=[];saveCart();renderCart();show('home');});
function updateCartBadge(){$('#cart-badge').textContent=state.cart.reduce((a,i)=>a+i.qty,0);}renderFeatured();renderCatalog(PRODUCTS);renderCart();updateCartBadge();show('home');