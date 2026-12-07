"use strict";
const $ = id => document.getElementById(id);
const cards = () => [...document.querySelectorAll('#tour-tiles .tour-card')];
const normalize = value => String(value || '').toLowerCase().replace(/[\s-]+/g,'');
function showTripPlannerPage(id){
 if(!$(id)) return;
 document.querySelectorAll('.app-page').forEach(page=>{page.hidden=page.id!==id;page.style.display=page.hidden?'none':'block';});
 window.scrollTo({top:0,behavior:'smooth'});
}
function openTourOnly(){showTripPlannerPage('destination-page');}
function openCustomizeChoice(){location.href='tripplanner-customized.html';}
function chooseTourDestination(destination){
 document.querySelectorAll('#destination-page .destination-selection-card button').forEach(button=>{
  const heading=button.closest('.destination-selection-card').querySelector('h2,h3');
  button.setAttribute('aria-pressed',String(!!heading && normalize(heading.textContent)===normalize(destination)));
 });
 let count=0;
 cards().forEach(card=>{card.hidden=normalize(card.dataset.destination)!==normalize(destination);if(!card.hidden)count++;});
 $('no-tour-message').hidden=count>0;
 $('selected-destination-title').textContent=destination+' Tour Packages';
 showTripPlannerPage('tours-page');
}
function getTour(id){
 const card=cards().find(c=>Number(c.dataset.tourId)===Number(id));
 if(!card)return null;
 const price=Number(card.querySelector('.tour-price').textContent.split('/')[0].replace(/[^\d.]/g,''));
 return {id:Number(id),name:card.querySelector('h3').textContent.trim(),destination:card.dataset.destination,price,image:card.querySelector('img').getAttribute('src')};
}
function openTourDetails(id){
 const tour=getTour(id),drawer=$('tourDetailsDrawer');
 const sections=[...drawer.querySelectorAll('.tour-detail-content')];
 const selected=sections.find(s=>Number(s.dataset.tourId)===Number(id));
 if(!selected||!tour)return;
 sections.forEach(s=>s.hidden=s!==selected);
 selected.querySelector('h2').textContent=tour.name;
 selected.querySelector('.tour-detail-price').textContent='₱'+tour.price.toLocaleString('en-PH')+' / person';
 selected.querySelector('img').src=tour.image;
 selected.querySelector('img').alt=tour.name;
 drawer.showModal();drawer.scrollTop=0;
}
function closeTourDetails(){ $('tourDetailsDrawer').close(); }
function getTripCart(){try{const c=JSON.parse(localStorage.getItem('travelCart')||'[]');return Array.isArray(c)?c:[];}catch{return [];}}
function updateTripCartCount(){ $('cart-count').textContent=getTripCart().reduce((n,t)=>n+(Number(t.quantity)||1),0); }
function addDrawerTourToCart(id){
 const tour=getTour(id);if(!tour||!Number.isFinite(tour.price)||tour.price<=0)return;
 const cart=getTripCart(),existing=cart.find(t=>Number(t.id)===tour.id);
 if(existing){Object.assign(existing,tour,{quantity:(Number(existing.quantity)||1)+1});}else cart.push({...tour,quantity:1});
 try{localStorage.setItem('travelCart',JSON.stringify(cart));updateTripCartCount();closeTourDetails();openTripCart();}catch{alert('Unable to save selected tour.');}
}
function openTripCart(){
 const cart=getTripCart(),items=$('cartItems');items.replaceChildren();let total=0;
 cart.forEach((tour,index)=>{const row=document.createElement('p'),qty=Number(tour.quantity)||1,subtotal=Number(tour.price)*qty;total+=subtotal;row.textContent=`${tour.name} × ${qty} — ₱${subtotal.toLocaleString('en-PH')} `;const remove=document.createElement('button');remove.type='button';remove.textContent='Remove';remove.onclick=()=>{cart.splice(index,1);try{localStorage.setItem('travelCart',JSON.stringify(cart));updateTripCartCount();openTripCart();}catch{alert('Unable to update selected tours.');}};row.append(remove);items.append(row);});
 if(!cart.length)items.textContent='No selected tours yet.';
 $('cartTotal').textContent='Estimated total: ₱'+total.toLocaleString('en-PH');if(!$('tripCart').open)$('tripCart').showModal();
}
function initializeHeader(){
 const form=$('headerSearchForm'),toggle=$('headerSearchToggle'),input=$('home-location-search'),menu=$('mobileMenuToggle'),nav=$('mainNavigation'),results=$('home-search-results');
 const links=[...results.querySelectorAll('a')];
 function filter(){const q=normalize(input.value);let matches=[];links.forEach(a=>{a.hidden=!q||!normalize(a.textContent).includes(q);if(!a.hidden)matches.push(a);});results.style.display=q?'flex':'none';return matches;}
 function setSearch(open){form.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.querySelector('i').className=open?'bi bi-x-lg':'bi bi-search';if(open){setMenu(false);input.focus();filter();}else results.style.display='none';}
 function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.querySelector('i').className=open?'bi bi-x-lg':'bi bi-list';if(open)setSearch(false);}
 toggle.onclick=()=>setSearch(form.hidden);menu.onclick=()=>setMenu(!nav.classList.contains('open'));input.addEventListener('input',filter);
 form.addEventListener('submit',e=>{e.preventDefault();const matches=filter();if(matches.length)location.href=matches[0].href;});
 document.addEventListener('click',e=>{if(!e.target.closest('.header-search-wrapper'))setSearch(false);if(!e.target.closest('.ppow-header'))setMenu(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){setSearch(false);setMenu(false);}});
 try{if(JSON.parse(localStorage.getItem('ppowCustomerLoggedIn_v1')||'false')===true)$('customerAccountButton').href='customer-account.html';}catch{}
}
document.addEventListener('DOMContentLoaded',()=>{
 initializeHeader();updateTripCartCount();
 const params=new URLSearchParams(location.search),destination=params.get('destination');
 if(params.get('view')==='customize'){openCustomizeChoice();return;}
 if(params.get('view')==='tour-only'){if(destination){const match=[...document.querySelectorAll('.destination-selection-card h2')].find(h=>normalize(h.textContent)===normalize(destination));if(match)chooseTourDestination(match.textContent.trim());else openTourOnly();}else openTourOnly();}else showTripPlannerPage('planner-page');
});
