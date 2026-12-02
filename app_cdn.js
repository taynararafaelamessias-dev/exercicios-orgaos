(function(){
  var C=[['carrossel_01','Ficha 1 · No enciende'],['carrossel_02','Ficha 12 · No enfría'],['carrossel_03','Ficha 6 · El compresor no arranca'],['carrossel_04','Ficha 15 · Hielo en la batería'],['carrossel_05','Ficha 26 · Gotea la unidad interior'],['carrossel_06','Ficha 41 · Fuga de refrigerante'],['carrossel_07','Índice: lo que dice el cliente'],['carrossel_08','Quién puede hacer cada trabajo'],['carrossel_09','Las herramientas de cada ficha'],['carrossel_10','Bonus 1 · Tabla de códigos Daikin'],['carrossel_11_pacote','Versión Completa: guía + 4 bonus'],['carrossel_12_bonus1','Bonus 1 · Códigos de Error'],['carrossel_13_bonus2','Bonus 2 · Checklist de Mantenimiento'],['carrossel_14_bonus3','Bonus 3 · La Normativa en 1 Página'],['carrossel_15_bonus4','Bonus 4 · Mensajes Listos para el Cliente']];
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
