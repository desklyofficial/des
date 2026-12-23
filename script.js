const P=[["5ByGxKD5Q8I","Adjustable laptop stand",4500,"Ergonomics","Raises your screen to reduce neck strain. Adjustable and foldable."],["SLvOPQDNqfM","Wireless keyboard and mouse",5900,"Tech","Fewer cables and more desk space."],["2vrbec8atp0","Desk organiser",2500,"Organisation","Separate slots keep stationery and papers in reach."],["ZyXBmcdOLsc","LED study lamp",3800,"Ergonomics","Comfortable light for late study."],["OldR3doyd0A","Premium desk mat",2200,"Organisation","Protects the desk and smooths mouse movement."],["43xpOwurMEI","Laptop backpack",6500,"Carry","Padded laptop pocket for daily travel."]];
const pic=(i,c="")=>`<img ${c} src="https://unsplash.com/photos/${P[i][0]}/download?force=true&w=700" alt="${P[i][1]}">`;
const wish=new Set(),$=s=>document.querySelector(s),cart={},rs=v=>"Rs. "+v.toLocaleString("en-LK");
function shop(){const c=$("#cat").value;$("#list").innerHTML=P.map((p,i)=>(c=="All"||c==p[3])&&p[1].toLowerCase().includes($("#search").value.trim().toLowerCase())?`<div class="p">${pic(i,'class="ph" loading="lazy"')}<h3>${p[1]}</h3><p>${p[4]}</p><p><b>${rs(p[2])}</b> <span class="m">In stock (demo)</span></p><button data-add="${i}">Add to cart</button><button data-save="${i}" aria-pressed="${wish.has(i)}">${wish.has(i)?"♥ Saved":"♡ Wishlist"}</button></div>`:"").join("")||"<p>No products match. Try another word or category.</p>"}
function draw(){let t=0,n=0;$("#items").innerHTML=Object.entries(cart).map(([i,q])=>{t+=P[i][2]*q;n+=q;return`<p>${P[i][1]} × ${q} <button data-del="${i}">Remove one</button></p>`}).join("")||"<p>Your cart is empty. Add a product above.</p>";const off=$("#code").value.trim().toUpperCase()=="WELCOME10"?Math.round(t*.1):0;$("#n").textContent=n;$("#total").textContent="Total: "+rs(t-off)+(off?" (10% off applied)":"");return n}
document.onclick=e=>{const s=e.target.dataset.save;if(s){wish.has(+s)?wish.delete(+s):wish.add(+s);shop()}const a=e.target.dataset.add,d=e.target.dataset.del;if(a){cart[a]=(cart[a]||0)+1;$("#done").textContent="";draw()}if(d){if(!--cart[d])delete cart[d];draw()}};
$("#cat").onchange=shop;$("#search").oninput=shop;$("#code").oninput=draw;
$("#order").onsubmit=e=>{e.preventDefault();if(!draw()){$("#done").textContent="Add a product before ordering.";return}const pts=Math.floor(+$("#total").textContent.split("(")[0].replace(/\D/g,"")/100);$("#done").textContent="Demo order DK-1001 confirmed. "+$("#total").textContent+". You would earn "+pts+" DESKLY reward points.";for(const k in cart)delete cart[k];e.target.reset();draw()};
$("#track").onsubmit=e=>{e.preventDefault();$("#status").textContent="Sample status: order packed, awaiting courier."};
const answers=[
[/deliver|shipping|arrive|how long/,"Proposed delivery time is 2 to 5 working days across Sri Lanka."],
[/return|refund|exchange/,"You can return an unused product in its packaging within 7 days (proposed policy)."],
[/pay|card|visa|cash|cod|bank|wallet/,"We propose Visa, Mastercard, bank transfer, digital wallets and cash on delivery."],
[/discount|offer|promo|code/,"Use WELCOME10 for 10% off your first order."],
[/track|where.*order|order status/,"Use the Track an order box in the Payments section."],
[/price|cost|product|stock|sell/,"You can see all products and prices in the Products section."],
[/contact|phone|email|address|hours|open/,"Email support@deskly.lk or visit the Contact section. Hours: 9 AM to 6 PM."],
[/\b(hi|hello|hey)\b/,"Hello! Ask me about delivery, payments, returns or discounts."]];
$("#chat").onsubmit=e=>{e.preventDefault();const t=$("#q").value.toLowerCase(),m=answers.find(x=>x[0].test(t));$("#a").textContent=m?m[1]:"Sorry, I do not know that yet. Please use the contact form below or email support@deskly.lk."};
document.querySelectorAll(".f").forEach(f=>f.onsubmit=e=>{e.preventDefault();f.querySelector("[role=status]").textContent=f.dataset.msg;f.reset()});
const spot=[[50,28],[50,70],[15,28],[84,24],[82,70],[16,72]],set=new Set([0,1]);
function desk(){$("#picks").innerHTML=P.map((p,i)=>i==4?"":`<button data-pick="${i}" aria-pressed="${set.has(i)}">${p[1]}</button>`).join("");$("#mat").innerHTML=[...set].map(i=>`<figure style="left:${spot[i][0]}%;top:${spot[i][1]}%">${pic(i)}</figure>`).join("");$("#sum").textContent="Your setup: "+rs([...set].reduce((t,i)=>t+P[i][2],0))}
$("#picks").onclick=e=>{const i=e.target.dataset.pick;if(i){set.has(+i)?set.delete(+i):set.add(+i);desk()}};
$("#addset").onclick=()=>{set.forEach(i=>cart[i]=(cart[i]||0)+1);draw();if(set.size)$("#cart").scrollIntoView()};
let kit=[];
$("#quiz").onsubmit=e=>{e.preventDefault();kit=$("#need").value.split(",");$("#kit").textContent="For a "+$("#who").value+", we suggest: "+kit.map(i=>P[i][1]).join(" and ")+". Total "+rs(kit.reduce((t,i)=>t+P[i][2],0))+".";$("#addkit").hidden=false};
$("#addkit").onclick=()=>{kit.forEach(i=>cart[i]=(cart[i]||0)+1);draw();$("#cart").scrollIntoView()};
shop();draw();desk();
const splash=$("#splash"),enter=()=>{splash.classList.add("out");setTimeout(()=>splash.remove(),600)};
$("#skip").onclick=enter;setTimeout(enter,3200);
