"use strict";
const $=id=>document.getElementById(id);
const normalize=value=>String(value||'').toLowerCase().replace(/[\s-]+/g,'');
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

const INQUIRY_URL="inquiry.html";
const MAX_PAX=30;
document.addEventListener("DOMContentLoaded",()=>{
 initializeHeader();
 const el={ask:$("askBlock"),yes:$("yesBtn"),no:$("noBtn"),status:$("status"),flight:$("flightBlock"),arrival:$("arrival"),departure:$("departure"),pax:$("pax"),up:$("paxUp"),down:$("paxDown"),error:$("error"),next:$("continueBtn")};
 function localNow(){const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,16);}
 function hideQuestion(selected){selected.setAttribute("aria-pressed","true");el.yes.disabled=true;el.no.disabled=true;el.ask.classList.add("gone");setTimeout(()=>{el.ask.hidden=true;},450);}
 function syncPax(){const n=Number(el.pax.value);el.up.disabled=el.flight.disabled||n>=MAX_PAX;el.down.disabled=el.flight.disabled||n<=1;}
 function validate(){const a=el.arrival.value,d=el.departure.value,n=Number(el.pax.value),now=localNow();let msg="";el.arrival.min=now;el.departure.min=a&&a>now?a:now;if(a&&a<now)msg="Arrival cannot be in the past.";else if(a&&d&&d<=a)msg="Departure must be after arrival.";else if(!Number.isInteger(n)||n<1||n>MAX_PAX)msg="Enter 1 to 30 pax.";el.error.textContent=msg;el.next.disabled=el.flight.disabled||!a||!d||!!msg;syncPax();return !el.next.disabled;}
 el.yes.addEventListener("click",()=>{hideQuestion(el.yes);el.flight.disabled=false;validate();el.arrival.focus();});
 el.no.addEventListener("click",()=>{hideQuestion(el.no);el.status.hidden=false;el.status.textContent="No problem! Taking you to our inquiry form…";setTimeout(()=>location.href=INQUIRY_URL,1500);});
 function setPax(n){el.pax.value=Math.max(1,Math.min(MAX_PAX,Math.round(n)||1));validate();}
 el.up.addEventListener("click",()=>setPax(Number(el.pax.value)+1));el.down.addEventListener("click",()=>setPax(Number(el.pax.value)-1));
 el.pax.addEventListener("blur",()=>setPax(Number(el.pax.value)));[el.arrival,el.departure,el.pax].forEach(i=>i.addEventListener("input",validate));
// ==========================================
// CONTINUE TO GUEST INFORMATION
// ==========================================

el.next.addEventListener("click", () => {

    if (!validate()) return;

    const info = {
        bookedFlight: true,
        arrival: el.arrival.value,
        departure: el.departure.value,
        pax: Number(el.pax.value)
    };

    el.status.hidden = false;

    try {

        sessionStorage.setItem(
            "bookingInfo",
            JSON.stringify(info)
        );

        el.status.textContent = "Flight details saved.";

        // Redirect to Guest Information
        window.location.href = "guestinformation.html";

    } catch (error) {

        el.status.textContent =
            "Unable to save flight details. Please try again.";

    }

});
 validate();
});
