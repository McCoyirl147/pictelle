/* Dated UK delivery estimates on product pages. Working days skip weekends and UK bank holidays. */
(function(){
 var HOL={'2027-01-01':1,'2027-03-26':1,'2027-03-29':1,'2027-05-03':1,'2027-05-31':1,'2027-07-12':1,'2027-08-30':1,'2027-12-27':1,'2027-12-28':1,'2028-01-03':1};
 function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
 function addWD(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());while(n>0){x.setDate(x.getDate()+1);var w=x.getDay();if(w!==0&&w!==6&&!HOL[iso(x)])n--;}return x;}
 function fmt(d){return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric'});}
 var els=document.querySelectorAll('[data-eta-min]');
 if(!els.length)return;
 var now=new Date();
 var today=new Date(now.toLocaleString('en-US',{timeZone:'Europe/London'}));
 els.forEach(function(el){
  var a=addWD(today,parseInt(el.dataset.etaMin,10)),b=addWD(today,parseInt(el.dataset.etaMax,10));
  el.textContent='Estimated UK delivery: '+fmt(a)+' \u2013 '+fmt(b)+' if ordered today ('+fmt(today)+').'+(el.dataset.etaNote?' '+el.dataset.etaNote:'');
 });
})();
