const foods = [
 {id:1,name:"Classic Veg Burger",category:"Quick Bites",price:65,rating:"4.8",tag:"BESTSELLER",desc:"Crispy patty, fresh lettuce & house sauce.",img:"https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600&auto=format&fit=crop"},
 {id:2,name:"Paneer Tikka Roll",category:"Snacks",price:75,rating:"4.7",tag:"STUDENT FAV",desc:"Spiced paneer wrapped in a soft rumali roti.",img:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&auto=format&fit=crop"},
 {id:3,name:"Margherita Pizza",category:"Meals",price:120,rating:"4.9",tag:"FRESHLY BAKED",desc:"Classic cheese, tomato and fragrant basil.",img:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&auto=format&fit=crop"},
 {id:4,name:"Masala Maggi",category:"Quick Bites",price:45,rating:"4.6",tag:"QUICK PICK",desc:"Hot, tasty noodles with a desi masala twist.",img:"https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600&auto=format&fit=crop"},
 {id:5,name:"Crispy French Fries",category:"Snacks",price:55,rating:"4.7",tag:"CRUNCHY",desc:"Golden fries with a sprinkle of seasoning.",img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop"},
 {id:6,name:"Veg Hakka Noodles",category:"Meals",price:90,rating:"4.5",tag:"CANTEEN PICK",desc:"Wok-tossed noodles with colourful vegetables.",img:"https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&auto=format&fit=crop"},
 {id:7,name:"Cold Coffee",category:"Drinks",price:50,rating:"4.8",tag:"CHILL OUT",desc:"Creamy, chilled coffee for your afternoon break.",img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop"},
 {id:8,name:"Fresh Lime Soda",category:"Drinks",price:35,rating:"4.6",tag:"REFRESHING",desc:"A fizzy, citrusy refresh between classes.",img:"https://images.unsplash.com/photo-1513558161293-cfaf765edfd4?w=600&auto=format&fit=crop"}
];
let cart = JSON.parse(localStorage.getItem("quickbiteCart") || "[]");
let activeCategory = "All";
const $ = id => document.getElementById(id);
const money = amount => `₹${amount}`;
const safeText = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));

function renderMenu(){
 const query = $("searchFood").value.trim().toLowerCase();
 const visible = foods.filter(food => (activeCategory==="All" || food.category===activeCategory) && (food.name.toLowerCase().includes(query) || food.desc.toLowerCase().includes(query)));
 $("foodGrid").innerHTML = visible.length ? visible.map(food => `
  <article class="food-card"><div class="food-image"><img src="${food.img}" alt="${safeText(food.name)}" loading="lazy"><span class="food-tag">${food.tag}</span></div>
  <div class="food-details"><div class="food-title-row"><h3>${safeText(food.name)}</h3><span class="food-price">${money(food.price)}</span></div><p>${safeText(food.desc)}</p>
  <div class="food-bottom"><span class="food-rating">★ ${food.rating} · ${food.category}</span><button class="add-btn" data-add="${food.id}">+ Add</button></div></div></article>`).join("") : `<p class="empty-cart">No items found. Try another search.</p>`;
 document.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click",()=>addToCart(Number(button.dataset.add))));
}
function saveCart(){localStorage.setItem("quickbiteCart",JSON.stringify(cart));renderCart();}
function addToCart(id){const found=cart.find(item=>item.id===id);if(found)found.qty++;else cart.push({id,qty:1});saveCart();showToast("Added to your cart!");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function subtotal(){return cart.reduce((sum,item)=>sum+foods.find(f=>f.id===item.id).price*item.qty,0);}
function renderCart(){
 const count=cart.reduce((sum,item)=>sum+item.qty,0);$("cartCount").textContent=count;$("drawerCount").textContent=`(${count})`;$("cartSubtotal").textContent=money(subtotal());$("checkoutTotal").textContent=money(subtotal());
 $("cartItems").innerHTML=cart.length?cart.map(item=>{const food=foods.find(f=>f.id===item.id);return `<div class="cart-row"><img src="${food.img}" alt="${safeText(food.name)}"><div><strong>${safeText(food.name)}</strong><small>${money(food.price)} each</small><div class="qty-controls"><button data-qty="${food.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${food.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><span class="line-price">${money(food.price*item.qty)}</span></div>`}).join(""):`<div class="empty-cart">Your cart is looking hungry.<br>Add something delicious from the menu!</div>`;
 document.querySelectorAll("[data-qty]").forEach(button=>button.addEventListener("click",()=>changeQty(Number(button.dataset.qty),Number(button.dataset.delta))));
}
function openOverlay(id){$(id).classList.add("open");document.body.style.overflow="hidden";}
function closeOverlay(id){$(id).classList.remove("open");if(!document.querySelector(".overlay.open"))document.body.style.overflow="";}
function showToast(message){$("toast").textContent=message;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2600);}
$("filters").querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{activeCategory=button.dataset.category;$("filters").querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===button));renderMenu();}));
$("searchFood").addEventListener("input",renderMenu);
$("openCart").addEventListener("click",()=>openOverlay("cartOverlay"));
document.querySelectorAll("[data-close]").forEach(button=>button.addEventListener("click",()=>closeOverlay(button.dataset.close)));
document.querySelectorAll(".overlay").forEach(overlay=>overlay.addEventListener("click",event=>{if(event.target===overlay)closeOverlay(overlay.id)}));
document.addEventListener("keydown",event=>{if(event.key==="Escape")document.querySelectorAll(".overlay.open").forEach(overlay=>closeOverlay(overlay.id));});
$("checkoutButton").addEventListener("click",()=>{if(!cart.length){showToast("Add at least one item first.");return;}closeOverlay("cartOverlay");openOverlay("checkoutOverlay");});
const today=new Date();const todayString=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);$("pickupDate").min=todayString;$("pickupDate").value=todayString;
$("checkoutForm").addEventListener("submit",event=>{
 event.preventDefault();if(!cart.length){showToast("Your cart is empty.");return;}if(!event.currentTarget.reportValidity())return;
 const form=Object.fromEntries(new FormData(event.currentTarget).entries());
 const order={id:`QB-${String(Date.now()).slice(-6)}`,items:cart.map(item=>({...item})),total:subtotal(),...form,status:"Received",createdAt:new Date().toISOString(),checkInAt:null,receivedAt:null,waitMinutes:null,guaranteeApplied:false,review:null};
 const orders=JSON.parse(localStorage.getItem("quickbiteOrders")||"[]");orders.push(order);localStorage.setItem("quickbiteOrders",JSON.stringify(orders));
 $("successOrderId").textContent=order.id;
 $("successOrderSummary").innerHTML=`${order.items.reduce((n,item)=>n+item.qty,0)} item(s) · ${money(order.total)}<br>Pickup: ${safeText(order.pickupDate)} · ${safeText(order.pickupTime)}<br>Name: ${safeText(order.studentName)}`;
 closeOverlay("checkoutOverlay");openOverlay("successOverlay");cart=[];saveCart();event.currentTarget.reset();$("pickupDate").value=todayString;
});
$("doneButton").addEventListener("click",()=>{closeOverlay("successOverlay");$("trackId").value=$("successOrderId").textContent;$("trackForm").dispatchEvent(new Event("submit",{cancelable:true}));document.querySelector("#track").scrollIntoView({behavior:"smooth"});});
function getOrders(){return JSON.parse(localStorage.getItem("quickbiteOrders")||"[]");}
function saveOrders(orders){localStorage.setItem("quickbiteOrders",JSON.stringify(orders));}
function showOrder(order){
 const result=$("trackResult");
 const itemCount=order.items.reduce((n,item)=>n+item.qty,0);
 let html=`<strong>${safeText(order.id)} · ${safeText(order.status)}</strong><br>${itemCount} item(s) · ${money(order.total)}<br>Pickup slot: ${safeText(order.pickupTime)} on ${safeText(order.pickupDate)}<br>`;
 if(order.checkInAt && !order.receivedAt){const mins=Math.max(0,Math.floor((Date.now()-new Date(order.checkInAt).getTime())/60000));html+=`<span class="status-line">✓ Pickup check-in recorded · Waiting ${mins} minute(s)</span>`;}
 if(order.receivedAt){html+=`<span class="status-line">Food handover recorded · Wait time: ${order.waitMinutes} minute(s)</span>`;if(order.guaranteeApplied)html+=`<span class="guarantee-free">🎉 30-minute guarantee applied — THIS ORDER IS FREE. Amount due: ₹0</span>`;else html+=`<span class="status-line">Wait was within 30 minutes. Amount due: ${money(order.total)}</span>`;}
 if(!order.checkInAt){html+=`<div class="track-actions"><button class="primary" id="checkInButton">I have arrived — check in</button></div><small>Start the waiting timer only when you are physically at the pickup counter.</small>`;}
 else if(!order.receivedAt){html+=`<div class="track-actions"><button class="primary" id="receivedButton">Food handed to me</button></div><small>Tap when the canteen actually hands over your order. The demo calculates your waiting time.</small>`;}
 else if(!order.review){html+=`<form class="review-form" id="orderReviewForm"><strong>Rate your experience</strong><label>Food quality</label><select name="quality" required><option value="">Choose 1–5 stars</option><option value="1">1 — Poor</option><option value="2">2 — Fair</option><option value="3">3 — Good</option><option value="4">4 — Very good</option><option value="5">5 — Excellent</option></select><label>Freshness</label><select name="freshness" required><option value="">Choose 1–5 stars</option><option value="1">1 — Poor</option><option value="2">2 — Fair</option><option value="3">3 — Good</option><option value="4">4 — Very good</option><option value="5">5 — Excellent</option></select><label>Time management</label><select name="timing" required><option value="">Choose 1–5 stars</option><option value="1">1 — Poor</option><option value="2">2 — Fair</option><option value="3">3 — Good</option><option value="4">4 — Very good</option><option value="5">5 — Excellent</option></select><label>Comment (optional)</label><textarea name="comment" rows="2" placeholder="Share your feedback..."></textarea><button class="primary" type="submit">Submit review</button></form>`;}
 else{html+=`<span class="status-line">✓ Thank you — your review has been saved in this browser.</span>`;}
 result.innerHTML=html;
 const checkIn=$("checkInButton");if(checkIn)checkIn.addEventListener("click",()=>{const orders=getOrders();const current=orders.find(o=>o.id===order.id);if(!current||current.checkInAt)return;current.checkInAt=new Date().toISOString();current.status="Student checked in";saveOrders(orders);showOrder(current);});
 const received=$("receivedButton");if(received)received.addEventListener("click",()=>{const orders=getOrders();const current=orders.find(o=>o.id===order.id);if(!current||!current.checkInAt||current.receivedAt)return;current.receivedAt=new Date().toISOString();current.waitMinutes=Math.max(0,Math.floor((new Date(current.receivedAt)-new Date(current.checkInAt))/60000));current.guaranteeApplied=current.waitMinutes>30;current.status=current.guaranteeApplied?"Free under 30-minute guarantee":"Collected";saveOrders(orders);showOrder(current);});
 const reviewForm=$("orderReviewForm");if(reviewForm)reviewForm.addEventListener("submit",event=>{event.preventDefault();const data=Object.fromEntries(new FormData(reviewForm).entries());const orders=getOrders();const current=orders.find(o=>o.id===order.id);if(!current||current.review)return;current.review={...data,submittedAt:new Date().toISOString()};saveOrders(orders);const reviews=JSON.parse(localStorage.getItem("quickbiteReviews")||"[]");reviews.push({orderId:current.id,studentName:current.studentName,quality:Number(data.quality),freshness:Number(data.freshness),timing:Number(data.timing),comment:data.comment});localStorage.setItem("quickbiteReviews",JSON.stringify(reviews));showOrder(current);showToast("Thanks! Your review has been saved.");});
}
$("trackForm").addEventListener("submit",event=>{
 event.preventDefault();const id=$("trackId").value.trim().toUpperCase();const order=getOrders().find(item=>item.id.toUpperCase()===id);
 if(!order){$("trackResult").textContent="We couldn't find that order in this browser. Check the ID or place a demo order first.";return;}
 showOrder(order);
});
$("loginOpen").addEventListener("click",()=>openOverlay("loginOverlay"));
function updateLoginFields(){
 const isStudent=$("loginAccountType").value==="student";
 $("studentIdWrap").hidden=!isStudent;
 $("visitorOtpWrap").hidden=isStudent;
 $("loginStudentId").required=isStudent;
 $("loginOtp").required=!isStudent;
}
$("loginAccountType").addEventListener("change",updateLoginFields);
updateLoginFields();
$("loginForm").addEventListener("submit",event=>{
 event.preventDefault();if(!event.currentTarget.reportValidity())return;
 const data=Object.fromEntries(new FormData(event.currentTarget).entries());
 if(data.accountType==="visitor" && data.otp!=="123456"){showToast("Demo OTP is 123456.");return;}
 localStorage.setItem("quickbiteUser",JSON.stringify({accountType:data.accountType,phone:data.phone,studentId:data.studentId||"",signedInAt:new Date().toISOString()}));
 closeOverlay("loginOverlay");event.currentTarget.reset();updateLoginFields();
 showToast(data.accountType==="student"?"Student demo sign-in successful.":"Visitor demo OTP verified.");
});
$("mobileMenu").addEventListener("click",()=>{$("navLinks").classList.toggle("open");$("mobileMenu").textContent=$("navLinks").classList.contains("open")?"×":"☰";});
$("navLinks").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{$("navLinks").classList.remove("open");$("mobileMenu").textContent="☰";}));
renderMenu();renderCart();
