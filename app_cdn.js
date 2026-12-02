(function(){
  var C=[['ficha_01','Ficha 1 · No enciende'],['ficha_02','Ficha 12 · No enfría'],['ficha_03','Ficha 6 · El compresor no arranca'],['ficha_04','Ficha 15 · Hielo en la batería'],['ficha_05','Ficha 19 · No calienta'],['ficha_06','Ficha 26 · Gotea la unidad interior'],['ficha_07','Ficha 33 · Vibración en la exterior'],['ficha_08','Ficha 37 · Mal olor'],['ficha_09','Ficha 41 · Fuga de refrigerante'],['ficha_10','Ficha 45 · Error de sonda'],['ficha_11','Ficha 49 · Una unidad no funciona'],['ficha_12','Ficha 55 · Equipo con R22']];
  var t=document.getElementById('mtrack'),h='';
  for(var r=0;r<2;r++){C.forEach(function(c){h+='<figure class="slide"'+(r?' aria-hidden="true"':'')+'><img src="https://cdn.jsdelivr.net/gh/taynararafaelamessias-dev/exercicios-orgaos@442f1f7ca57f831ff5c3577e00b5449010844c65/imagens/'+c[0]+'.webp" alt="'+c[1]+'"><figcaption>'+c[1]+'</figcaption></figure>';});}
  t.innerHTML=h;
  function hold(el){el.addEventListener('touchstart',function(){el.classList.add('hold')},{passive:true});el.addEventListener('touchend',function(){el.classList.remove('hold')});el.addEventListener('touchcancel',function(){el.classList.remove('hold')});}
  hold(document.getElementById('marquee'));
  var bt=document.getElementById('btrack');
  [].slice.call(bt.children).forEach(function(c){var x=c.cloneNode(true);x.setAttribute('aria-hidden','true');bt.appendChild(x)});
  hold(document.getElementById('bmarq'));
  document.querySelectorAll('a.cta').forEach(function(a){a.addEventListener('click',function(){var v=a.getAttribute('data-v')||'13.99';try{fbq('track','InitiateCheckout',{value:parseFloat(v),currency:'EUR'})}catch(e){}})});
  var q=new URLSearchParams(location.search),src=q.get('utm_content')||q.get('src')||'',sck=q.get('utm_campaign')||q.get('sck')||'';
  if(src||sck){document.querySelectorAll('a.cta').forEach(function(a){var u=new URL(a.href);if(src)u.searchParams.set('src',src);if(sck)u.searchParams.set('sck',sck);['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){if(q.get(k))u.searchParams.set(k,q.get(k))});a.href=u.toString();});}
})();
