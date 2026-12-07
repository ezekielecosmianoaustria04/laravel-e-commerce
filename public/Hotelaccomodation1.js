var ICON='<svg viewBox="0 0 24 24"><path d="M3 18V6M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="10" r="2"/></svg>';
var COS=["Palawan Seaside Hotel","Puerto Bay Resort","Wonder Garden Inn"];
var COLORS=["#cfe3df","#e6e1cb","#dfd3e3","#e3d4d0"];
var ROOMS=[
 {id:"standard",n:"Standard Room",c:[0,1,2],d:"Cozy room for 1–2 guests"},
 {id:"valued",n:"Valued Room",c:[0,1],d:"Better value, extra space"},
 {id:"deluxe",n:"Deluxe Room",c:[1,2],d:"Spacious with a view"},
 {id:"family",n:"Family Room",c:[0,2],d:"Good for 4–6 guests"},
 {id:"twin",n:"Twin Room",c:[1],d:"Two single beds"},
 {id:"suite",n:"Suite",c:[0],d:"Living area and bedroom"},
 {id:"garden",n:"Garden Room",c:[2],d:"Opens to the garden"},
 {id:"premier",n:"Premier Room",c:[0,1],d:"Top floor, premium comfort"}
];
var app=document.getElementById("app"),filter="all";
function page1(){
 var list=ROOMS.filter(function(r){return filter==="all"||r.c.indexOf(+filter)>-1});
 var opts='<option value="all">All hotel companies</option>'+COS.map(function(c,i){return '<option value="'+i+'"'+(filter==String(i)?' selected':'')+'>'+c+'</option>'}).join("");
 app.innerHTML='<div class="top"><div><h1>Hotel Accommodation</h1><p class="sub">'+list.length+' room types available</p></div><div><label for="f">Hotel company</label><select id="f">'+opts+'</select></div></div><div class="grid">'+
 list.map(function(r,i){return '<div class="card" onclick="goPage2(\''+r.id+'\')"><div class="pic" style="background:'+COLORS[i%4]+'">'+ICON+'<span class="tag">'+r.n+'</span></div></div>'}).join("")+'</div>';
 document.getElementById("f").onchange=function(e){filter=e.target.value;page1()};
}
var sel="standard";
function toggleSearch(){var b=document.getElementById("sbar");b.hidden=!b.hidden;if(!b.hidden)document.getElementById("q").focus()}
function goPage1(){location.hash="page-1";route()}
function goPage2(id){sel=id;location.hash="page-2";route()}
function page2(){
 var r=ROOMS.filter(function(x){return x.id===sel})[0]||ROOMS[0];
 app.innerHTML='<button class="back" onclick="goPage1()">← Back to Hotel Accommodation</button><div class="top"><div><h1>Hotel Accommodation</h1></div></div><h2>'+r.n.replace(" Room","")+'</h2><div class="grid">'+
 r.c.map(function(i){return '<div class="card" onclick="goPage3()"><div class="pic" style="background:'+COLORS[i]+'">'+ICON+'</div><div class="info" style="color:var(--ink);font-weight:700;font-size:16px">'+COS[i]+'</div></div>'}).join("")+'</div>';
}
var bed={size:"Single Bed",n:1,extra:0,slide:0,err:"",ok:""};
var SLIDES=["#bcd7f5,#8fb8ec","#cfe3df,#a6cfc8","#e6e1cb,#d4cda8"];
var PIC='<svg viewBox="0 0 64 64" width="90" height="90"><rect x="4" y="6" width="56" height="52" rx="8" fill="#4a8fe0"/><circle cx="21" cy="22" r="6" fill="#fff"/><path d="M4 50l16-18 12 12 10-8 18 16v6a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8z" fill="#bcd7f5"/></svg>';
function goPage3(){bed={size:"Single Bed",n:1,extra:0,slide:0,err:"",ok:""};location.hash="page-3";route()}
function peso(n){return (n<0?"\u2212":"")+"\u20B1"+Math.abs(n).toLocaleString("en-US")}
function p3(k,v){bed[k]=v;bed.err="";bed.ok="";page3()}
function fail(m){bed.err=m;bed.ok="";page3()}
function chg(d){var x=bed.n+d;if(x<1)return fail("Minimum of 1 bed.");if(x>4)return fail("Maximum of 4 beds per room.");p3("n",x)}
function addBed(){if(bed.extra>=3)return fail("You can add up to 3 extra beds only.");p3("extra",bed.extra+1)}
function book(){
 if(!bed.size)return fail("Please select a bed size.");
 if(!(bed.n>=1&&bed.n<=4))return fail("Number of beds must be from 1 to 4.");
 bed.err="";bed.ok="\u2713 Details are valid. Ready to book!";page3()}
function doSearch(){
 var q=document.getElementById("q"),e=document.getElementById("qerr"),v=q.value.trim(),m="";
 if(!v)m="Please enter a location.";
 else if(v.length<2)m="Enter at least 2 characters.";
 else if(!/^[A-Za-z\u00C0-\u024F .,'-]+$/.test(v))m="Use letters only (no numbers or symbols).";
 e.textContent=m;q.style.outline=m?"2px solid #b3261e":"";
 if(!m)goPage1()}
function page3(){
 var rate=3600,add=bed.extra*500,disc=Math.round((rate+add)*0.15),total=rate+add-disc;
 var sizes='<option value=""'+(bed.size?'':' selected')+'>Select bed size</option>'+["Single Bed","Double Bed","Queen Bed","King Bed"].map(function(x){return '<option'+(x===bed.size?' selected':'')+'>'+x+'</option>'}).join("");
 app.innerHTML='<button class="back" onclick="goPage2(sel)">\u2190 Back</button><div class="p3">'+
 '<div class="gal" style="background:linear-gradient(160deg,'+SLIDES[bed.slide].replace(",","," )+')"><button class="arw l" onclick="p3(\'slide\',(bed.slide+2)%3)">\u2039</button>'+PIC+'<div class="pl">Pic lang</div><button class="arw r" onclick="p3(\'slide\',(bed.slide+1)%3)">\u203A</button></div>'+
 '<aside class="offer"><div class="oh"><h3>\u2726 Hotel Special Offer</h3><span class="save">Save 15%</span></div>'+
 '<div class="row"><div class="grow"><label>Bed Size</label><select onchange="p3(\'size\',this.value)">'+sizes+'</select></div>'+
 '<div><label>No. of Beds</label><div class="step"><button onclick="chg(-1)">\u2212</button><span>'+bed.n+'</span><button onclick="chg(1)">+</button></div></div></div>'+
 '<hr><div class="oh"><h4>\u2295 Add-ons</h4><span class="opt">Optional</span></div><p class="sm">Customize your room by adding extra beds.</p>'+
 '<button class="addb" onclick="addBed()">\u2295 Add Another Bed</button>'+
 '<p class="sm">'+(bed.extra?'Extra beds added: '+bed.extra+' <a href="#page-3" onclick="p3(\'extra\',bed.extra-1);return false">Remove one</a>':'Click Add Another Bed to customize your room.')+'</p>'+
 '<div class="sum"><div><span>Room Rate</span><b>'+peso(rate)+'</b></div><div><span>Additional Beds</span><b>'+peso(add)+'</b></div><div><span>Discount (15%)</span><b>'+peso(-disc)+'</b></div><div class="tot"><span>Total</span><b>'+peso(total)+'</b></div></div>'+
 (bed.err?'<p class="msg bad">'+bed.err+'</p>':bed.ok?'<p class="msg good">'+bed.ok+'</p>':'')+'<button class="btn bk" onclick="book()">Book Now</button></aside></div>';
}
function route(){var h=location.hash;h==="#page-3"?page3():h==="#page-2"?page2():page1();window.scrollTo(0,0)}
window.addEventListener("hashchange",route);route();
