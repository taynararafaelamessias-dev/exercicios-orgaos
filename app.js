(function(){
  var C=[['carrossel_01','Órgãos do tronco'],['carrossel_02','O coração: corte interno'],['carrossel_03','O olho: vista externa'],['carrossel_04','O encéfalo: corte sagital'],['carrossel_05','As meninges'],['carrossel_06','O néfron'],['carrossel_07','A orelha'],['carrossel_08','Os alvéolos'],['carrossel_09','A boca e os dentes'],['carrossel_10','Relacione cada órgão ao seu sistema'],['carrossel_11_completo','Plano Completo: órgãos + músculos + 4 bônus'],['carrossel_12_bonus1','Plano Completo · Bônus 1'],['carrossel_13_bonus2','Plano Completo · Bônus 2'],['carrossel_14_bonus3','Plano Completo · Bônus 3'],['carrossel_15_bonus4','Plano Completo · Bônus 4']];
  var t=document.getElementById('mtrack'),h='';
  for(var r=0;r<2;r++){C.forEach(function(c){h+='<figure class="slide"'+(r?' aria-hidden="true"':'')+'><img src="imagens/'+c[0]+'.webp" alt="'+c[1]+'"><figcaption>'+c[1]+'</figcaption></figure>';});}
  t.innerHTML=h;
  var m=document.getElementById('marquee');
  m.addEventListener('touchstart',function(){m.classList.add('hold')},{passive:true});
  m.addEventListener('touchend',function(){m.classList.remove('hold')});
  m.addEventListener('touchcancel',function(){m.classList.remove('hold')});
  document.querySelectorAll('a.cta').forEach(function(a){if(a.getAttribute('href').charAt(0)==='#')return;var v=a.href.indexOf('B109012492Y')>-1?29.90:18.99;a.addEventListener('click',function(){try{fbq('track','InitiateCheckout',{value:v,currency:'BRL'})}catch(e){}})});
  var q=new URLSearchParams(location.search),src=q.get('utm_content')||q.get('src')||'',sck=q.get('utm_campaign')||q.get('sck')||'';
  if(src||sck){document.querySelectorAll('a.cta').forEach(function(a){if(a.getAttribute('href').charAt(0)==='#')return;var u=new URL(a.href);if(src)u.searchParams.set('src',src);if(sck)u.searchParams.set('sck',sck);['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){if(q.get(k))u.searchParams.set(k,q.get(k))});a.href=u.toString();});}
  var M=[['musc_01','Músculos do Corpo Humano'],['musc_02','Corpo inteiro: vista anterior'],['musc_03','Corpo inteiro: vista posterior'],['musc_04','Músculos da face'],['musc_05','Abdome: as camadas'],['musc_06','Ombro: vista posterior'],['musc_07','Coxa: vista anterior'],['musc_08','Panturrilha'],['musc_09','Revisão: ligue o músculo à função']];
  var t2=document.getElementById('mtrack2'),h2='';
  for(var r2=0;r2<2;r2++){M.forEach(function(c){h2+='<figure class="slide"'+(r2?' aria-hidden="true"':'')+'><img src="imagens/'+c[0]+'.webp" alt="'+c[1]+'" loading="lazy"><figcaption>'+c[1]+'</figcaption></figure>';});}
  t2.innerHTML=h2;
  var mm=document.getElementById('mmarq');
  mm.addEventListener('touchstart',function(){mm.classList.add('hold')},{passive:true});
  mm.addEventListener('touchend',function(){mm.classList.remove('hold')});
  mm.addEventListener('touchcancel',function(){mm.classList.remove('hold')});
  var bt=document.getElementById('btrack');
  [].slice.call(bt.children).forEach(function(c){var x=c.cloneNode(true);x.setAttribute('aria-hidden','true');bt.appendChild(x)});
  var bm=document.getElementById('bmarq');
  bm.addEventListener('touchstart',function(){bm.classList.add('hold')},{passive:true});
  bm.addEventListener('touchend',function(){bm.classList.remove('hold')});
  bm.addEventListener('touchcancel',function(){bm.classList.remove('hold')});
})();
