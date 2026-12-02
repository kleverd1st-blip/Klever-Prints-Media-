const services = [
 ["Flex Banner","Large-format banners for events, shops and promotions.","▧"],
 ["SAV Stickers","Custom stickers for vehicles, shops, products and branding.","✳"],
 ["Jotters & Notepads","Custom branded jotters, notebooks and office stationery.","▤"],
 ["Exercise Books","School exercise books and customized educational materials.","▥"],
 ["Programmes & Cards","Burial, wedding, anniversary and church programme cards.","▣"],
 ["Magazines","Magazine layout, printing and finishing.","▤"],
 ["Customized Shirts","T-shirts, polo shirts, hoodies and branded clothing.","◉"],
 ["Business Cards & Flyers","Business cards, flyers and promotional print materials.","▧"],
 ["Roll-up Banners","Portable display banners for events and businesses.","▥"],
 ["Caps, Mugs & ID Cards","Customized promotional items and identification cards.","◈"],
 ["Indoor Signage","Acrylic signs, reception signs, office signs and wall branding.","▣"],
 ["Outdoor Signage","Shop signboards, fascia signs and outdoor promotional displays.","▰"]
];
const grid = document.getElementById("serviceGrid");
const itemsArea = document.getElementById("itemsArea");
function populateSelect(sel){ services.forEach(([name])=>{const opt=document.createElement("option");opt.value=name;opt.textContent=name;sel.appendChild(opt);}); }
function addServiceCard(){
  const card=document.createElement("article"); card.className="service-card";
  card.innerHTML=`<div class="service-icon">✦</div><h3>Print & Branding</h3><p>Custom printing and branding for your business, event or personal project.</p><button type="button">Request a quote →</button>`;
  card.querySelector("button").addEventListener("click",()=>{document.getElementById("order").scrollIntoView({behavior:"smooth"});});grid.appendChild(card);
}
services.forEach(([name,desc,icon])=>{
  const card=document.createElement("article"); card.className="service-card";
  card.innerHTML=`<div class="service-icon">${icon}</div><h3>${name}</h3><p>${desc}</p><button type="button">Request a quote →</button>`;
  card.querySelector("button").addEventListener("click",()=>{const sel=itemsArea.querySelector("select");sel.value=name;document.getElementById("order").scrollIntoView({behavior:"smooth"});});
  grid.appendChild(card);
});
populateSelect(itemsArea.querySelector("select"));
document.getElementById("addItem").addEventListener("click",()=>{
 const wrap=document.createElement("div");wrap.className="order-item";
 wrap.innerHTML=`<label>Service<select name="service" class="serviceSelect" required><option value="">Select a service</option></select></label><div class="form-row"><label>Quantity<input name="quantity" type="number" min="1" value="1" required></label><label>Size / dimensions<input name="size" placeholder="e.g. A5 or 6ft × 4ft"></label></div><label>Material / finishing<input name="material" placeholder="e.g. flex, SAV, acrylic, matte"></label><button type="button" class="removeItem btn btn-outline-light">Remove item</button>`;
 itemsArea.appendChild(wrap);populateSelect(wrap.querySelector("select"));wrap.querySelector(".removeItem").addEventListener("click",()=>wrap.remove());
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("quoteForm").addEventListener("submit",e=>{
 e.preventDefault();const f=e.currentTarget;const d=Object.fromEntries(new FormData(f).entries());
 const items=[...itemsArea.querySelectorAll(".order-item")].map((item,i)=>{const fields=new FormData();item.querySelectorAll("select,input").forEach(el=>fields.append(el.name,el.value));const x=Object.fromEntries(fields.entries());return `${i+1}. ${x.service}\n   Quantity: ${x.quantity}\n   Size: ${x.size||"Not specified"}\n   Material/finishing: ${x.material||"Not specified"}`;});
 const msg=["Hello Klever Prints Media, I would like to place/request a print order.",`Name: ${d.name}`,`Phone: ${d.phone}`,"ITEMS:",...items,`Design: ${d.design}`,`Delivery/collection: ${d.delivery}`,`Additional details: ${d.details||"None"}`,"Please confirm the price, production timeline and payment instructions. Thank you."].join("\n");
 document.getElementById("formStatus").textContent="Opening WhatsApp with your order request…";
 window.open("https://wa.me/2348132696625?text="+encodeURIComponent(msg),"_blank","noopener");
});
document.getElementById("trackWhatsApp").addEventListener("click",e=>{
  e.preventDefault();const ref=document.getElementById("orderRef").value.trim();
  const msg=ref?`Hello Klever Prints Media, please help me check the status of order ${ref}.`:"Hello Klever Prints Media, I would like an update on my order. I will provide my order reference.";
  window.open("https://wa.me/2348132696625?text="+encodeURIComponent(msg),"_blank","noopener");
});
document.getElementById("year").textContent=new Date().getFullYear();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));}
