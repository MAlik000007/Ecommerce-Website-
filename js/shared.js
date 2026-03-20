/* shared.js — header, footer, data, helpers */

// ── Stars
function stars(rating, sz=12){
  const f=Math.round(rating);
  let h='<span class="stars">';
  for(let s=1;s<=5;s++){
    const c=s<=f?'#f59e0b':'#d1d5db';
    h+=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="${c}" style="width:${sz}px;height:${sz}px"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z"/></svg>`;
  }
  return h+'</span>';
}

// ── Path prefix (pages/ vs root)
const IS_SUBPAGE = window.location.pathname.includes('/pages/');
const ROOT = IS_SUBPAGE ? '../' : '';

// ── Cart helpers
function getCart(){
  try{ const d=localStorage.getItem('ec_cart'); if(d) return JSON.parse(d); } catch(e){}
  return [
    {id:1,name:"T-shirts with multiple colors, for men and lady",size:"medium",color:"blue",material:"Plastic",seller:"Artel Market",price:78.99,qty:9,img:"Bitmap"},
    {id:2,name:"T-shirts with multiple colors, for men and lady",size:"medium",color:"blue",material:"Plastic",seller:"Best factory LLC",price:39.00,qty:3,img:"image_26"},
    {id:3,name:"T-shirts with multiple colors, for men and lady",size:"medium",color:"blue",material:"Plastic",seller:"Artel Market",price:170.50,qty:1,img:"image_24"},
  ];
}
function setCart(c){ localStorage.setItem('ec_cart',JSON.stringify(c)); refreshBadge(); }
function getSaved(){
  try{ const d=localStorage.getItem('ec_saved'); if(d) return JSON.parse(d); } catch(e){}
  return [
    {id:1,name:"GoPro HERO6 4K Action Camera",price:99.50,img:"image_32"},
    {id:2,name:"GoPro HERO6 4K Action Camera",price:99.50,img:"image_23"},
    {id:3,name:"GoPro HERO6 4K Action Camera",price:99.50,img:"8_1"},
    {id:4,name:"GoPro HERO6 4K Action Camera",price:99.50,img:"image_34"},
  ];
}
function setSaved(s){ localStorage.setItem('ec_saved',JSON.stringify(s)); }
function refreshBadge(){
  const c=getCart();
  const tot=c.reduce((s,i)=>s+i.qty,0);
  const b=document.getElementById('cart-badge');
  if(b) b.textContent=tot;
}

// ── Pagination
function renderPager(elId, page, total, fnName){
  const el=document.getElementById(elId); if(!el) return;
  let h=`<select class="pager-sel"><option>Show 9</option><option>Show 18</option><option>Show 36</option></select>`;
  h+=`<button class="pg-btn" ${page===1?'disabled':''} onclick="${fnName}(${page-1})">‹</button>`;
  for(let n=1;n<=total;n++) h+=`<button class="pg-btn ${page===n?'on':''}" onclick="${fnName}(${n})">${n}</button>`;
  h+=`<button class="pg-btn" ${page===total?'disabled':''} onclick="${fnName}(${page+1})">›</button>`;
  el.innerHTML=h;
}

// ── Discount banner
function discBanner(){
  return `<div class="disc-banner">
    <div class="dt"><p>Super discount on more than 100 USD</p><span>Have you ever finally just write dummy info</span></div>
    <button class="shop-btn" onclick="alert('Shop now')">Shop now</button>
  </div>`;
}

// ─────────────────────────────────────────
// HEADER
// ─────────────────────────────────────────
function renderHeader(){
  const el=document.getElementById('header'); if(!el) return;
  const cats=[
    {name:'Electronics',url:`${ROOT}pages/computer-tech.html`},
    {name:'Clothes',url:`${ROOT}pages/clothes.html`},
    {name:'Home',url:`${ROOT}pages/home-interiors.html`},
    {name:'Sports',url:`${ROOT}pages/sports-outdoor.html`},
    {name:'Toys',url:`${ROOT}pages/more-categories.html`},
    {name:'Automotive',url:`${ROOT}pages/automobiles.html`},
  ];
  const helpItems=['Help Center','Contact Us','FAQ','Shipping Info'];
  const navLinks=['Hot offers','Gift boxes','Projects','Menu item'];
  const currencies=[{l:'English, USD',v:'usd'},{l:'Pakistan, PKR',v:'pkr'},{l:'Saudi, SAR',v:'sar'}];
  const countries=['🇺🇸 United States','🇩🇪 Germany','🇫🇷 France','🇵🇰 Pakistan','🇦🇪 Arabic Emirates','🇬🇧 Great Britain','🇨🇳 China'];

  el.innerHTML=`
  <div class="top-header">
    <div class="inner">
      <img src="${ROOT}assets/images.js" style="display:none" id="img-preload"/>
      <img src="" id="hdr-logo" alt="Logo" class="logo-img" onclick="window.location.href='${ROOT}index.html'"/>
      <div class="search-wrap">
        <input type="text" id="s-input" placeholder="Search" onkeydown="if(event.key==='Enter')doSearch()"/>
        <select id="s-cat">
          <option>All category</option>
          ${cats.map(c=>`<option>${c.name}</option>`).join('')}
        </select>
        <button class="search-btn" onclick="doSearch()">Search</button>
      </div>
      <div class="hdr-icons">
        <button class="hdr-icon" onclick="alert('Profile')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clip-rule="evenodd"/></svg>
          <span>Profile</span>
        </button>
        <button class="hdr-icon" onclick="alert('Messages')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97a48.901 48.901 0 0 1-3.476.383.39.39 0 0 0-.297.17l-2.755 4.133a.75.75 0 0 1-1.248 0l-2.755-4.133a.39.39 0 0 0-.297-.17 48.9 48.9 0 0 1-3.476-.384c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97ZM6.75 8.25a.75.75 0 0 1 .75-.75h9a.75.75 0 0 1 0 1.5h-9a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5H12a.75.75 0 0 0 0-1.5H7.5Z" clip-rule="evenodd"/></svg>
          <span>Message</span>
        </button>
        <button class="hdr-icon" onclick="alert('Orders')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"/></svg>
          <span>Orders</span>
        </button>
        <button class="hdr-icon" onclick="window.location.href='${ROOT}pages/cart.html'" style="position:relative">
          <div style="position:relative;display:inline-block">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z"/></svg>
            <span class="cart-dot" id="cart-badge">3</span>
          </div>
          <span>My cart</span>
        </button>
      </div>
    </div>
  </div>
  <div class="nav-bar">
    <div class="inner">
      <div class="nav-left">
        <div style="position:relative">
          <button class="nav-item" onclick="toggleDD('dd-cat')">☰ All category</button>
          <ul class="dropdown" id="dd-cat">
            ${cats.map(c=>`<li onclick="window.location.href='${c.url}';closeDD()">${c.name}</li>`).join('')}
          </ul>
        </div>
        ${navLinks.map(l=>`<button class="nav-item" onclick="alert('${l}')">${l}</button>`).join('')}
        <div style="position:relative">
          <button class="nav-item" onclick="toggleDD('dd-help')">Help ▾</button>
          <ul class="dropdown" id="dd-help">
            ${helpItems.map(h=>`<li onclick="alert('${h}');closeDD()">${h}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="nav-right">
        <select class="nav-sel">${currencies.map(c=>`<option>${c.l}</option>`).join('')}</select>
        <select class="nav-sel">${countries.map(c=>`<option>${c}</option>`).join('')}</select>
      </div>
    </div>
  </div>`;

  // Set logo after IMG loaded
  setTimeout(()=>{
    const logo=document.getElementById('hdr-logo');
    if(logo && typeof gi==='function') logo.src=gi('logo_colored');
  },50);
  refreshBadge();
}

function toggleDD(id){
  document.querySelectorAll('.dropdown').forEach(d=>{ if(d.id!==id) d.classList.remove('open'); });
  document.getElementById(id)?.classList.toggle('open');
}
function closeDD(){ document.querySelectorAll('.dropdown').forEach(d=>d.classList.remove('open')); }
document.addEventListener('click', e=>{ if(!e.target.closest('.nav-item')&&!e.target.closest('.dropdown')) closeDD(); });
function doSearch(){
  const q=document.getElementById('s-input')?.value?.trim();
  const c=document.getElementById('s-cat')?.value;
  if(!q){alert('Please enter a search term.');return;}
  alert(`Searching "${q}" in ${c}`);
}

// ─────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────
function renderFooter(){
  const el=document.getElementById('footer'); if(!el) return;
  const cols={
    About:['About Us','Find store','Categories','Blogs'],
    Partnership:['About Us','Find store','Categories','Blogs'],
    Information:['Help Center','Money Refund','Shipping','Contact us'],
    'For users':['Login','Register','Settings','My Orders'],
  };
  const socSVGs=[
    `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/></svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"/></svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/></svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"/></svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 576 512"><path d="M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zM232.2 337.6l0-162.4 142.7 81.2-142.7 81.2z"/></svg>`,
  ];

  el.innerHTML=`
  <div class="footer-nl">
    <h3>Subscribe on our newsletter</h3>
    <p>Get daily news on upcoming offers from many suppliers all over the world</p>
    <div class="nl-row">
      <input type="email" id="nl-email" placeholder="Email" onkeydown="if(event.key==='Enter')doSubscribe()"/>
      <button onclick="doSubscribe()">Subscribe</button>
    </div>
    <p class="nl-ok" id="nl-ok" style="display:none">✓ You've successfully subscribed!</p>
  </div>
  <div class="footer-main">
    <div class="inner">
      <div class="footer-brand">
        <img id="footer-logo" src="" alt="Logo"/>
        <p>Best information about the company goes here but now lorem ipsum is</p>
        <div class="footer-socials">
          ${socSVGs.map(s=>`<button class="soc-btn">${s}</button>`).join('')}
        </div>
      </div>
      ${Object.entries(cols).map(([h,ls])=>`
        <div class="footer-col">
          <h4>${h}</h4>
          <ul>${ls.map(l=>`<li onclick="alert('${l}')">${l}</li>`).join('')}</ul>
        </div>`).join('')}
      <div class="footer-apps">
        <h4>Get App</h4>
        <img id="footer-play" src="" alt="Google Play" onclick="alert('Google Play')"/>
        <img id="footer-app" src="" alt="App Store" onclick="alert('App Store')"/>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="inner">
      <span>© 2024 Ecommerce.</span>
      <select><option>🌐 English</option><option>🌐 Arabic</option><option>🌐 French</option></select>
    </div>
  </div>`;

  setTimeout(()=>{
    if(typeof gi!=='function') return;
    const fl=document.getElementById('footer-logo'); if(fl) fl.src=gi('logo_colored');
    const fp=document.getElementById('footer-play'); if(fp) fp.src=gi('Group');
    const fa=document.getElementById('footer-app'); if(fa) fa.src=gi('market_button');
  },50);
}

function doSubscribe(){
  const em=document.getElementById('nl-email')?.value?.trim();
  if(!em||!em.includes('@')){alert('Enter a valid email.');return;}
  const ok=document.getElementById('nl-ok'); if(ok){ok.style.display='block';}
  document.getElementById('nl-email').value='';
  setTimeout(()=>{const ok=document.getElementById('nl-ok');if(ok)ok.style.display='none';},3000);
}

// ─────────────────────────────────────────
// PRODUCT DATA
// ─────────────────────────────────────────
const GP = [ // Grid view products
  {id:1, name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:1128,rating:7.5,orders:154,ship:"Free Shipping",verified:true, brand:"Samsung",feat:"Metallic",      img:"image_33"},
  {id:2, name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:1128,rating:5.0,orders:154,ship:"Free Shipping",verified:true, brand:"Apple",  feat:"Metallic",      img:"image_23"},
  {id:3, name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:null,rating:7.5,orders:154,ship:"Free Shipping",verified:false,brand:"Huawei", feat:"Plastic cover", img:"image_32"},
  {id:4, name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:1028,rating:7.5,orders:154,ship:"Free Shipping",verified:true, brand:"Samsung",feat:"8GB Ram",       img:"image_32"},
  {id:5, name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:1128,rating:7.5,orders:154,ship:"Free Shipping",verified:true, brand:"Apple",  feat:"Metallic",      img:"6_1"},
  {id:6, name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:null,rating:7.5,orders:154,ship:"Free Shipping",verified:false,brand:"Pocco",  feat:"Metallic",      img:"image_23"},
  {id:7, name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:1028,rating:7.5,orders:154,ship:"Free Shipping",verified:true, brand:"Samsung",feat:"Large Memory",  img:"image_34"},
  {id:8, name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:1128,rating:7.5,orders:154,ship:"Free Shipping",verified:true, brand:"Apple",  feat:"Super power",   img:"8_1"},
  {id:9, name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:1128,rating:7.5,orders:154,ship:"Free Shipping",verified:true, brand:"Samsung",feat:"Metallic",      img:"image_33"},
  {id:10,name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:null,rating:7.5,orders:154,ship:"Free Shipping",verified:false,brand:"Lenovo", feat:"8GB Ram",       img:"image_86"},
  {id:11,name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:1128,rating:7.5,orders:154,ship:"Free Shipping",verified:true, brand:"Apple",  feat:"Metallic",      img:"image_32"},
  {id:12,name:"GoPro HERO6 4K Action Camera - Black",price:99.50,oldPrice:1028,rating:7.5,orders:154,ship:"Free Shipping",verified:true, brand:"Samsung",feat:"Plastic cover", img:"image_34"},
];

const LP = [ // List view products
  {id:1,name:"Canon Camera EOS 2000, Black 10x zoom",   price:998,oldPrice:1128,rating:3.5,orders:154,ship:"Free Shipping",verified:true, img:"image_33",desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."},
  {id:2,name:"GoPro HERO6 4K Action Camera - Black",    price:998,oldPrice:null,rating:3.5,orders:154,ship:"Free Shipping",verified:true, img:"image_23",desc:"Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."},
  {id:3,name:"GoPro HERO6 4K Action Camera - Black",    price:998,oldPrice:null,rating:3.5,orders:154,ship:"Free Shipping",verified:false,img:"image_32",desc:"Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."},
  {id:4,name:"MacBook Pro 14-inch Laptop - Space Gray",  price:998,oldPrice:null,rating:4.0,orders:154,ship:"Free Shipping",verified:true, img:"image_34",desc:"Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."},
  {id:5,name:"Smart Watch Series 6 - Silver Aluminum",   price:998,oldPrice:1128,rating:4.0,orders:154,ship:"Free Shipping",verified:true, img:"8_1",    desc:"Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."},
  {id:6,name:"Wireless Headphones Premium - White",      price:998,oldPrice:null,rating:3.0,orders:154,ship:"Free Shipping",verified:false,img:"image_29",desc:"Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."},
];
