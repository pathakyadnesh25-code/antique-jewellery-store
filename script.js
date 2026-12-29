/* VIRASAT — Indian heritage jewellery storefront */
const BUSINESS={name:"Virasat Indian Heritage Jewellery",whatsapp:"",instagram:""};
// Starter catalogue: product names and prices are editable sample listings, not verified stock.
const products=[
{id:1,name:"Temple Lakshmi Necklace",category:"Necklaces",region:"South India",price:2499,oldPrice:2999,tag:"TEMPLE EDIT",image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85",description:"Temple-inspired necklace with traditional Lakshmi motif detailing."},
{id:2,name:"Antique Gold Jhumka",category:"Earrings",region:"South India",price:899,oldPrice:1199,tag:"CLASSIC",image:"https://images.unsplash.com/photo-1635767798638-3665a2c2b7b3?auto=format&fit=crop&w=800&q=85",description:"A heritage-inspired jhumka silhouette for festive occasions."},
{id:3,name:"Rajasthani Kundan Haar",category:"Necklaces",region:"Rajasthan",price:3299,oldPrice:3899,tag:"ROYAL EDIT",image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=85",description:"Inspired by the layered grandeur of Rajasthani kundan jewellery."},
{id:4,name:"Meenakari Chandbali",category:"Earrings",region:"Rajasthan",price:1199,oldPrice:1499,tag:"HANDCRAFT LOOK",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85",description:"Colourful meenakari-inspired chandbali earrings."},
{id:5,name:"Maharashtrian Thushi",category:"Necklaces",region:"Maharashtra",price:1899,oldPrice:2299,tag:"REGIONAL ICON",image:"https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=85",description:"A close-necked traditional Maharashtrian thushi-inspired design."},
{id:6,name:"Traditional Maharashtrian Nath",category:"Accessories",region:"Maharashtra",price:699,oldPrice:899,tag:"FESTIVE",image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85",description:"A nath-inspired festive accessory rooted in Maharashtrian adornment."},
{id:7,name:"Bengali Filigree Earrings",category:"Earrings",region:"West Bengal",price:999,oldPrice:1299,tag:"CRAFT EDIT",image:"https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=85",description:"Inspired by delicate Bengali gold filigree work."},
{id:8,name:"Shankha Pola Bangles",category:"Bangles",region:"West Bengal",price:799,oldPrice:999,tag:"TRADITION",image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=85",description:"A design nod to the ceremonial conch and red coral bangles of Bengal."},
{id:9,name:"Kutch Silver Statement Kada",category:"Bangles",region:"Gujarat",price:1499,oldPrice:1799,tag:"ARTISAN INSPIRED",image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=85",description:"Bold silver-look kada inspired by the adornment traditions of Kutch."},
{id:10,name:"Gujarati Beaded Haar",category:"Necklaces",region:"Gujarat",price:1299,oldPrice:1599,tag:"COLOUR STORY",image:"https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=85",description:"A colourful necklace inspired by Gujarati beadwork."},
{id:11,name:"Kashmiri Dejhoor Inspired Drops",category:"Earrings",region:"Kashmir",price:1099,oldPrice:1399,tag:"HERITAGE",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85",description:"Earrings inspired by the distinctive Kashmiri dejhoor form."},
{id:12,name:"Antique Heritage Ring",category:"Rings",region:"South India",price:749,oldPrice:949,tag:"EVERGREEN",image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85",description:"A statement ring with an antique-inspired finish."}
];
const $=id=>document.getElementById(id);
function load(key){try{const value=JSON.parse(localStorage.getItem(key));return Array.isArray(value)?value:[]}catch{return[]}}
let cart=load("virasat_cart").filter(x=>x&&Number.isFinite(Number(x.id))&&Number.isFinite(Number(x.quantity))&&x.quantity>0);
let wishlist=load("virasat_wishlist").map(Number).filter(id=>products.some(p=>p.id===id));
let activeCategory="All",activeRegion="All",searchTerm="",toastTimer;
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
function save(){try{localStorage.setItem("virasat_cart",JSON.stringify(cart));localStorage.setItem("virasat_wishlist",JSON.stringify(wishlist))}catch{showToast("Your browser storage is unavailable.")}}
function showToast(message){$("toast").textContent=message;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),2400)}
function productById(id){return products.find(p=>p.id===Number(id))}
function renderProducts(){
 const sort=$("sortProducts");let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(activeRegion==="All"||p.region===activeRegion)&&(!searchTerm||[p.name,p.category,p.region,p.description].join(" ").toLowerCase().includes(searchTerm.toLowerCase())));
 if(sort?.value==="low")list.sort((a,b)=>a.price-b.price);if(sort?.value==="high")list.sort((a,b)=>b.price-a.price);if(sort?.value==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
 $("activeRegion").textContent=activeRegion==="All"?"Showing all traditions":`Showing the ${activeRegion} inspired edit`;
 $("productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="wishlist-btn ${wishlist.includes(p.id)?"selected":""}" data-action="wishlist" data-id="${p.id}" aria-label="Save ${p.name}">${wishlist.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><p class="product-category">${p.category}</p><h3>${p.name}</h3><p class="product-region">Inspired by ${p.region}</p><a class="product-details-link" href="product.html?id=${p.id}">View details ↗</a><p class="product-price">${money(p.price)} <span class="old-price">${money(p.oldPrice)}</span></p><button class="add-cart-btn" data-action="add" data-id="${p.id}">ADD TO BAG +</button></div></article>`).join(""):`<div class="no-products"><h3>No pieces found</h3><p>Try another search or tradition.</p></div>`;
 document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b.dataset.category===activeCategory));
}
function renderCart(){
 const count=cart.reduce((n,i)=>n+i.quantity,0);$("cartCount").textContent=count;let total=0;
 $("cartItems").innerHTML=cart.length?cart.map(i=>{const p=productById(i.id);if(!p)return"";total+=p.price*i.quantity;return`<div class="cart-item"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="quantity-controls"><button data-action="decrease" data-id="${p.id}" aria-label="Decrease">−</button><span>${i.quantity}</span><button data-action="increase" data-id="${p.id}" aria-label="Increase">+</button></div></div><button class="remove-item" data-action="remove" data-id="${p.id}">Remove</button></div>`}).join(""):`<div class="empty-message"><h3>Your bag is waiting.</h3><p>Discover a piece that tells your story.</p></div>`;
 $("cartTotal").textContent=money(total);
}
function renderWishlist(){$("wishlistItems").innerHTML=wishlist.length?wishlist.map(id=>{const p=productById(id);return p?`<div class="wishlist-item"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><p>${money(p.price)}</p></div><button data-wishlist-remove="${p.id}">Remove</button></div>`:""}).join(""):`<div class="empty-message"><h3>No saved pieces yet.</h3><p>Tap the heart on a piece you love.</p></div>`}
function addToCart(id){const p=productById(id);if(!p)return;const found=cart.find(i=>i.id===p.id);if(found)found.quantity++;else cart.push({id:p.id,quantity:1});save();renderCart();showToast(p.name+" added to your bag.")}
function toggleWishlist(id){id=Number(id);wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save();renderProducts();renderWishlist();showToast(wishlist.includes(id)?"Saved to your wishlist.":"Removed from wishlist.")}
$("categoryFilters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;renderProducts()});
$("productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-action]");if(!b)return;b.dataset.action==="add"?addToCart(b.dataset.id):toggleWishlist(b.dataset.id)});
document.querySelectorAll(".region-card").forEach(b=>b.addEventListener("click",()=>{window.location.href="collections.html?region="+encodeURIComponent(b.dataset.region)}));
$("sortProducts").addEventListener("change",renderProducts);
$("searchToggle").addEventListener("click",()=>{$("searchPanel").classList.toggle("show");$("searchInput").focus()});
function search(){searchTerm=$("searchInput").value.trim();activeCategory="All";activeRegion="All";renderProducts();$("shop").scrollIntoView({behavior:"smooth"})}
$("searchButton").addEventListener("click",search);$("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")search()});
$("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-action]");if(!b)return;const id=Number(b.dataset.id),item=cart.find(i=>i.id===id);if(!item)return;if(b.dataset.action==="increase")item.quantity++;if(b.dataset.action==="decrease")item.quantity--;if(b.dataset.action==="remove"||item.quantity<=0)cart=cart.filter(i=>i.id!==id);save();renderCart()});
$("wishlistItems").addEventListener("click",e=>{const b=e.target.closest("[data-wishlist-remove]");if(b)toggleWishlist(b.dataset.wishlistRemove)});
function openDrawer(which){$("cartDrawer").classList.remove("open");$("wishlistDrawer").classList.remove("open");$(which).classList.add("open");$("overlay").classList.add("show")}
function closeDrawers(){$("cartDrawer").classList.remove("open");$("wishlistDrawer").classList.remove("open");$("overlay").classList.remove("show")}
$("cartToggle").addEventListener("click",()=>openDrawer("cartDrawer"));$("wishlistToggle").addEventListener("click",()=>{renderWishlist();openDrawer("wishlistDrawer")});
["closeCart","closeWishlist","continueShopping"].forEach(id=>$(id).addEventListener("click",closeDrawers));$("overlay").addEventListener("click",closeDrawers);document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawers()});
function checkout(){if(!cart.length){showToast("Your shopping bag is empty.");return}if(!/^91\d{10}$/.test(BUSINESS.whatsapp)){showToast("WhatsApp ordering is not configured yet. Please use Contact.");return}let total=0;let message=`Namaste ${BUSINESS.name}! I would like to enquire about these pieces:\n\n`;cart.forEach(i=>{const p=productById(i.id);if(!p)return;total+=p.price*i.quantity;message+=`${p.name} — ${p.region}\nQty: ${i.quantity} | ${money(p.price)} each\n\n`});message+=`Estimated subtotal: ${money(total)}\nPlease confirm availability, material details, delivery charges and ordering steps.`;window.open("https://wa.me/"+BUSINESS.whatsapp+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer")}
$("checkoutButton").addEventListener("click",checkout);
$("menuToggle").addEventListener("click",()=>{$("mainNav").classList.toggle("open");$("menuToggle").textContent=$("mainNav").classList.contains("open")?"×":"☰"});
$("mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
$("year").textContent=new Date().getFullYear();
$("footerWhatsApp").addEventListener("click",e=>{if(!/^91\d{10}$/.test(BUSINESS.whatsapp)){e.preventDefault();showToast("WhatsApp contact details will be added soon.")}});
$("footerWhatsApp").href= /^91\d{10}$/.test(BUSINESS.whatsapp)?"https://wa.me/"+BUSINESS.whatsapp:"#";
$("footerInstagram").href=/^https:\/\//.test(BUSINESS.instagram)?BUSINESS.instagram:"#";
$("footerInstagram").addEventListener("click",e=>{if(BUSINESS.instagram===""){e.preventDefault();showToast("Instagram profile will be added soon.")}});
$("shippingLink").addEventListener("click",e=>{e.preventDefault();showToast("Shipping terms will be shared before order confirmation.")});
$("policyLink").addEventListener("click",e=>{e.preventDefault();showToast("Privacy policy page is being prepared.")});
renderProducts();renderCart();renderWishlist();