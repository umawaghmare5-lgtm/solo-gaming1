const products = [
  {id:1,name:"Phantom X Headset",price:2499},{id:2,name:"Pulse Mechanical Keyboard",price:3999},
  {id:3,name:"Viper Wireless Mouse",price:1799},{id:4,name:"Neon XL Desk Mat",price:899},
  {id:5,name:"Indie Game Collection",price:1299},{id:6,name:"Studio USB Microphone",price:2199}
];
const cart = {};
const $ = (s)=>document.querySelector(s);
const money = n=>"₹"+n.toLocaleString("en-IN");
let toastTimer;
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),1900)}
function updateCart(){
  const count=Object.values(cart).reduce((a,b)=>a+b,0);
  $("#cartCount").textContent=count;
  const entries=products.filter(p=>cart[p.id]);
  $("#cartItems").innerHTML=entries.length?entries.map(p=>`<div class="cart-line"><div><strong>${p.name}</strong><small>${money(p.price)} each</small></div><div class="quantity"><button data-change="-1" data-id="${p.id}" aria-label="Remove one ${p.name}">−</button><span>${cart[p.id]}</span><button data-change="1" data-id="${p.id}" aria-label="Add one ${p.name}">+</button></div></div>`).join(""):'<p class="empty-cart">Your cart is waiting for its first pick.</p>';
  const total=entries.reduce((sum,p)=>sum+p.price*cart[p.id],0);
  $("#cartTotal").textContent=money(total);
}
document.querySelectorAll(".add-button").forEach(btn=>btn.addEventListener("click",()=>{
  const id=Number(btn.dataset.id);cart[id]=(cart[id]||0)+1;updateCart();toast("ADDED TO YOUR LOADOUT");
}));
$("#cartOpen").addEventListener("click",()=>{$("#cartOverlay").classList.add("open");$("#cartOverlay").setAttribute("aria-hidden","false")});
function closeCart(){$("#cartOverlay").classList.remove("open");$("#cartOverlay").setAttribute("aria-hidden","true")}
$("#cartClose").addEventListener("click",closeCart);
$("#cartOverlay").addEventListener("click",e=>{if(e.target===$("#cartOverlay"))closeCart()});
$("#cartItems").addEventListener("click",e=>{
  const btn=e.target.closest("[data-change]");if(!btn)return;
  const id=Number(btn.dataset.id);cart[id]=(cart[id]||0)+Number(btn.dataset.change);
  if(cart[id]<=0)delete cart[id];updateCart();
});
$("#checkoutButton").addEventListener("click",()=>toast("DEMO ONLY — NO PAYMENT IS PROCESSED"));
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  const filter=btn.dataset.filter;let visible=0;
  document.querySelectorAll(".product-card").forEach(card=>{const show=filter==="All"||card.dataset.category===filter;card.style.display=show?"":"none";if(show)visible++});
  $("#resultCount").textContent=String(visible).padStart(2,"0")+" PRODUCTS";
}));
document.querySelectorAll(".category-card").forEach(card=>card.addEventListener("click",()=>{
  const filter=card.dataset.filter;const button=[...document.querySelectorAll(".filter")].find(b=>b.dataset.filter===filter);
  if(button)button.click();
}));
$("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();$("#newsletterMessage").textContent="Thanks! This demo does not collect or send email addresses.";$("#email").value="";toast("THANKS FOR STOPPING BY")});
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav");const open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open))});
$("#mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false")}));
updateCart();
