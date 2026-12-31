/* Brings any cached or static page (including the GitHub Pages mirror) to the regular calendar price automatically. */
(function(){
 var cutoff=Date.parse('2027-02-01T00:05:00+00:00');
 var reps=[["<div class=\"topbar\">🎉 <b>New Year launch price:</b> personalised 2027 calendars <b>£41.99</b> launch price until 31 January, then £46.99</div>", "<div class=\"topbar\">Personalised 2027 photo calendars <b>£46.99</b> · <b>Free UK delivery</b></div>"], ["<div class=\"promo\"><div><b>New Year launch price</b><br>Personalised 2027 calendars: £41.99 launch price until 31 January 2027; £46.99 from 1 February 2027.</div><code>£41.99</code></div>", "<div class=\"promo\"><div><b>2027 photo calendar</b><br>Personalised 2027 calendars, with free UK delivery.</div><code>£46.99</code></div>"], ["New Year launch price · £41.99", "Personalised 2027 calendar · £46.99"], ["£41.99 <small>launch price</small>", "£46.99"], ["<p class=\"note\">£41.99 launch price until 31 January 2027; £46.99 from 1 February 2027.</p>", "<p class=\"note\">Printed to order from your photos.</p>"], ["<p class=\"note\">New Year launch price applied automatically until 31 January 2027.</p>", "<p class=\"note\">Free UK delivery included.</p>"], ["Free UK delivery. Launch price applied automatically until 31 January 2027.", "Free UK delivery included."], ["Launch price applied automatically.", "Free UK delivery included."], ["Personalised 2027 Photo Calendars — New Year launch price £41.99 | Pictelle", "Personalised 2027 Photo Calendars — £46.99 | Pictelle"], ["New Year launch price £41.99 until 31 January.", "£46.99."], ["https://buy.stripe.com/3cI00bfCOcJqeNadsF8bS2l", "https://buy.stripe.com/dRmaEPeyK8taawU60d8bS17"], ["£41.99", "£46.99"]];
 function tr(s){reps.forEach(function(r){s=s.split(r[0]).join(r[1]);});return s;}
 function norm(s){var t=document.createElement('template');t.innerHTML=s;return t.innerHTML;}
 function apply(){
  if(Date.now()<cutoff||!document.body)return;
  var b=document.body;
  /* Change only the smallest matching elements so upload forms and their listeners survive. */
  reps.forEach(function(r){
   if(r[0].indexOf('<')>=0){
    var start=document.createElement('template');start.innerHTML=r[0];
    var complete=start.content.children.length===1 && start.content.childNodes.length===1;
    var a=norm(r[0]), z=norm(r[1]);
    Array.prototype.slice.call(b.querySelectorAll('*')).reverse().forEach(function(el){
     if(el.tagName==='SCRIPT'||el.tagName==='FORM'||el.querySelector('form'))return;
     if(complete && norm(el.outerHTML)===a){el.outerHTML=r[1];return;}
     var h=el.innerHTML;
     if(h.indexOf(a)>=0 && !el.querySelector('form,input')){
       /* Prefer the smallest container. */
       var childHas=Array.prototype.some.call(el.children,function(c){return c.innerHTML.indexOf(a)>=0 || norm(c.outerHTML)===a;});
       if(!childHas)el.innerHTML=h.split(a).join(z);
     }
    });
   }else{
    var w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);
    var node;
    while((node=w.nextNode())){
     var p=node.parentNode;
     if(p && p.nodeName!=='STYLE' && node.nodeValue.indexOf(r[0])>=0 && p.nodeName!=='SCRIPT')
       node.nodeValue=node.nodeValue.split(r[0]).join(r[1]);
    }
   }
  });
  Array.prototype.forEach.call(document.querySelectorAll('[href],[action],[content],[data-checkout]'),function(el){
   ['href','action','content','data-checkout'].forEach(function(k){
    if(!el.hasAttribute(k))return;
    var v=el.getAttribute(k),n=tr(v);if(n!==v)el.setAttribute(k,n);
   });
  });
  var t=tr(document.title); if(t!==document.title)document.title=t;
 }
 function start(){
  var wait=cutoff-Date.now();
  if(wait<=0)apply();
  else if(wait<2147483000)setTimeout(function(){apply();},wait+1000);
 }
 start();
})();
