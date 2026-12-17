const foods = [
 {id:1,name:'Idli & Sambar',category:'Breakfast',price:35,emoji:'🥘',desc:'Soft idlis with fresh sambar'},
 {id:2,name:'Masala Dosa',category:'Breakfast',price:50,emoji:'🥞',desc:'Crispy dosa with chutney'},
 {id:3,name:'Veg Meals',category:'Meals',price:85,emoji:'🍛',desc:'A wholesome lunch plate'},
 {id:4,name:'Lemon Rice',category:'Meals',price:55,emoji:'🍋',desc:'Fresh and flavourful rice'},
 {id:5,name:'Veg Sandwich',category:'Snacks',price:45,emoji:'🥪',desc:'Toasted with crunchy veggies'},
 {id:6,name:'Samosa',category:'Snacks',price:20,emoji:'🥟',desc:'Crispy golden snack'},
 {id:7,name:'Fresh Lime',category:'Drinks',price:25,emoji:'🍹',desc:'Cool and refreshing'},
 {id:8,name:'Filter Coffee',category:'Drinks',price:20,emoji:'☕',desc:'Classic campus favourite'},
 {id:9,name:'Fruit Bowl',category:'Snacks',price:40,emoji:'🍉',desc:'Seasonal fresh fruits'}
];
let category='All';
let cart=JSON.parse(localStorage.getItem('canteenCart')||'{}');
const menu=document.querySelector('#menu');
const cartItems=document.querySelector('#cartItems');
const total=document.querySelector('#total');
const orderBtn=document.querySelector('#orderBtn');
function renderMenu(){
 const term=document.querySelector('#search').value.toLowerCase();
 const visible=foods.filter(f=>(category==='All'||f.category===category)&&f.name.toLowerCase().includes(term));
 menu.innerHTML=visible.length?visible.map(f=>`<article class="food-card"><div class="food-emoji">${f.emoji}</div><div class="food-info"><h3>${f.name}</h3><p>${f.desc}</p><div class="food-bottom"><span class="price">₹${f.price}</span><button class="add-btn" data-add="${f.id}" aria-label="Add ${f.name}">+</button></div></div></article>`).join(''):'<p class="empty">No matching food items found.</p>';
}
function save(){localStorage.setItem('canteenCart',JSON.stringify(cart));renderCart()}
function renderCart(){
 const entries=foods.filter(f=>cart[f.id]);
 cartItems.innerHTML=entries.length?entries.map(f=>`<div class="cart-row"><span>${f.emoji}</span><span class="cart-name">${f.name}</span><div class="qty"><button data-change="${f.id}" data-delta="-1" aria-label="Decrease">−</button><span>${cart[f.id]}</span><button data-change="${f.id}" data-delta="1" aria-label="Increase">+</button></div><strong>₹${f.price*cart[f.id]}</strong></div>`).join(''):'<p class="empty">Your cart is empty. Add something tasty!</p>';
 const count=entries.reduce((n,f)=>n+cart[f.id],0);
 const sum=entries.reduce((n,f)=>n+f.price*cart[f.id],0);
 document.querySelector('#cartCount').textContent=`${count} item${count===1?'':'s'}`;
 total.textContent=`₹${sum}`;orderBtn.disabled=count===0;
}
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
document.querySelector('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;category=b.dataset.category;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));renderMenu()});
document.querySelector('#search').addEventListener('input',renderMenu);
menu.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const id=b.dataset.add;cart[id]=(cart[id]||0)+1;save();toast('Added to your order')});
cartItems.addEventListener('click',e=>{const b=e.target.closest('[data-change]');if(!b)return;const id=b.dataset.change;cart[id]=(cart[id]||0)+Number(b.dataset.delta);if(cart[id]<=0)delete cart[id];save()});
orderBtn.addEventListener('click',()=>{const order={id:Date.now(),date:new Date().toLocaleString(),items:cart,total:foods.reduce((n,f)=>n+f.price*(cart[f.id]||0),0)};const history=JSON.parse(localStorage.getItem('canteenOrders')||'[]');history.unshift(order);localStorage.setItem('canteenOrders',JSON.stringify(history));cart={};save();toast('Order placed! (Demo confirmation)')});
renderMenu();renderCart();

let deferredPrompt;
const installBtn=document.querySelector('#installBtn');
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;installBtn.hidden=false});
installBtn.addEventListener('click',async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(err=>console.log('Service worker registration failed',err)))}
