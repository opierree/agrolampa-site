/* Marketplace: lista (marketplace.html) e página do anúncio (anuncio.html?id=ID) */
(function(){
  var $=function(id){return document.getElementById(id)};
  var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  var real=function(v){return v?'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}):'Consulte'};
  var catNome=function(id){for(var i=0;i<MK_CATEGORIAS.length;i++)if(MK_CATEGORIAS[i].id===id)return MK_CATEGORIAS[i].nome;return ''};
  var PIN='<svg class="mk-pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  var zap=function(a){return 'https://wa.me/'+a.vendedor.whats+'?text='+encodeURIComponent('Olá! Vi no Marketplace Rural do Agro Lampa e tenho interesse: '+a.titulo+(a.vendedor.codigo?' ('+a.vendedor.codigo+')':'')+'. '+location.origin+'/anuncio?id='+a.id)};

  var card=function(a){
    return '<a class="mk-card" href="anuncio.html?id='+esc(a.id)+'">'+
      '<span class="mk-foto"><img src="'+esc(a.fotos[0])+'" alt="'+esc(a.titulo)+'" loading="lazy" onerror="this.parentNode.classList.add(\'sem\');this.remove()"><span class="mk-selo">'+esc(catNome(a.cat))+'</span>'+(a.fotos.length>1?'<span class="mk-qtd">'+a.fotos.length+' fotos</span>':'')+'</span>'+
      '<span class="mk-corpo"><b class="mk-titulo">'+esc(a.titulo)+'</b><span class="mk-local">'+PIN+esc(a.cidade)+'</span>'+
      '<span class="mk-rodape"><strong class="mk-preco">'+real(a.preco)+'</strong><span class="mk-vend"><img src="'+esc(a.vendedor.logo)+'" alt="" loading="lazy">'+esc(a.vendedor.nome)+'</span></span></span></a>';
  };

  /* ===== Lista ===== */
  var grade=$('mk-grade');
  if(grade){
    var filtros=$('mk-filtros'),conta=$('mk-conta'),atual='todos';
    var usadas=MK_CATEGORIAS.filter(function(c){return ANUNCIOS.some(function(a){return a.cat===c.id})});
    filtros.innerHTML='<button type="button" aria-pressed="true" data-cat="todos">Todos <span>'+ANUNCIOS.length+'</span></button>'+
      usadas.map(function(c){var n=ANUNCIOS.filter(function(a){return a.cat===c.id}).length;return '<button type="button" aria-pressed="false" data-cat="'+c.id+'">'+esc(c.nome)+' <span>'+n+'</span></button>'}).join('');
    var desenhar=function(){
      var l=ANUNCIOS.filter(function(a){return atual==='todos'||a.cat===atual});
      grade.innerHTML=l.map(card).join('')+
        '<a class="mk-card mk-anuncie" href="https://wa.me/5511992636948?text='+encodeURIComponent('Olá! Quero anunciar no Marketplace Rural do Agro Lampa.')+'" target="_blank" rel="noopener"><span class="mk-anuncie-ico">+</span><b>Anuncie aqui</b><small>Máquinas, animais, veículos, imóveis e produtos do campo.</small><span class="ir">Falar no WhatsApp</span></a>';
      conta.textContent=l.length+(l.length===1?' anúncio':' anúncios');
    };
    filtros.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;atual=b.getAttribute('data-cat');
      [].forEach.call(filtros.children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});desenhar()});
    desenhar();
  }

  /* ===== Vitrine na página inicial ===== */
  var home=$('mk-home');
  if(home){
    home.innerHTML=ANUNCIOS.slice(0,7).map(card).join('')+
      '<a class="mk-card mk-anuncie" href="https://wa.me/5511992636948?text='+encodeURIComponent('Olá! Quero anunciar no Marketplace Rural do Agro Lampa.')+'" target="_blank" rel="noopener"><span class="mk-anuncie-ico">+</span><b>Anuncie aqui</b><small>Máquinas, animais, veículos, imóveis e produtos do campo.</small><span class="ir">Falar no WhatsApp</span></a>';
  }

  /* ===== Página do anúncio ===== */
  var pag=$('pagina-anuncio');
  if(pag){
    var id=new URLSearchParams(location.search).get('id')||'';
    var A=null;ANUNCIOS.forEach(function(x){if(x.id===id)A=x});
    if(!A){pag.innerHTML='<div class="wrap mk-vazio"><h1>Anúncio não encontrado</h1><p>Ele pode ter sido vendido ou retirado do ar.</p><a class="btn btn-folha" href="marketplace.html">Ver o Marketplace Rural</a></div>';return}
    document.title=A.titulo+' — Marketplace Rural Agro Lampa | São Carlos e região';
    var md=document.querySelector('meta[name="description"]');if(md)md.setAttribute('content',A.titulo+' · '+A.cidade+' · '+real(A.preco));
    var V=A.vendedor,F=A.fotos;
    var thumbs=F.map(function(f,i){return '<button type="button" class="mk-thumb'+(i===0?' ativo':'')+'" data-i="'+i+'" aria-label="Foto '+(i+1)+'"><img src="'+esc(f)+'" alt="" loading="lazy" onerror="this.parentNode.remove()"></button>'}).join('');
    var outros=ANUNCIOS.filter(function(x){return x.id!==A.id}).slice(0,4);
    pag.innerHTML=
      '<div class="wrap mk-pag">'+
        '<nav class="mk-trilha" aria-label="Você está em"><a href="index.html">Início</a><span>/</span><a href="marketplace.html">Marketplace Rural</a><span>/</span><span>'+esc(catNome(A.cat))+'</span></nav>'+
        '<div class="mk-pag-grade">'+
          '<div class="mk-galeria">'+
            '<div class="mk-palco"><img id="mk-principal" src="'+esc(F[0])+'" alt="'+esc(A.titulo)+'" onerror="this.style.visibility=\'hidden\'" onload="this.style.visibility=\'\'">'+
              (F.length>1?'<button type="button" class="mk-seta ant" aria-label="Foto anterior">‹</button><button type="button" class="mk-seta prox" aria-label="Próxima foto">›</button>':'')+
              '<span class="mk-contador" id="mk-contador">1 / '+F.length+'</span><button type="button" class="mk-ampliar" id="mk-ampliar" aria-label="Ampliar foto">⤢</button></div>'+
            (F.length>1?'<div class="mk-thumbs" id="mk-thumbs">'+thumbs+'</div>':'')+
          '</div>'+
          '<aside class="mk-lado">'+
            '<div class="mk-caixa">'+
              '<span class="mk-selo-pag">'+esc(catNome(A.cat))+' · '+esc(A.tipo)+'</span>'+
              '<h1>'+esc(A.titulo)+'</h1>'+
              '<p class="mk-local-pag">'+PIN+esc(A.bairro?A.bairro+', ':'')+esc(A.cidade)+'</p>'+
              '<p class="mk-preco-pag">'+real(A.preco)+'</p>'+(A.precoObs?'<p class="mk-obs">'+esc(A.precoObs)+'</p>':'')+
              '<a class="btn btn-folha mk-btn" href="'+zap(A)+'" target="_blank" rel="noopener"><svg class="icone"><use href="#i-zap"/></svg>Tenho interesse</a>'+
              (V.link?'<a class="btn btn-linha mk-btn" href="'+esc(V.link)+'" target="_blank" rel="noopener">'+esc(V.linkTxt||'Ver anúncio original')+'<svg class="icone"><use href="#i-seta"/></svg></a>':'')+
            '</div>'+
            '<div class="mk-caixa mk-vendedor">'+
              '<img src="'+esc(V.logo)+'" alt="'+esc(V.nome)+'">'+
              '<div><small>Anunciado por</small><b>'+(V.parceiro?'<a href="parceiro.html?p='+esc(V.parceiro)+'">'+esc(V.nome)+'</a>':esc(V.nome))+'</b>'+(V.detalhe?'<span>'+esc(V.detalhe)+'</span>':'')+'<a href="https://wa.me/'+esc(V.whats)+'" target="_blank" rel="noopener">'+esc(V.whatsTxt)+'</a></div>'+
            '</div>'+
          '</aside>'+
          '<div class="mk-info">'+
            '<section class="mk-bloco"><h2>Destaques</h2><dl class="mk-destaques">'+A.destaques.map(function(d){return '<div><dt>'+esc(d[0])+'</dt><dd>'+esc(d[1])+'</dd></div>'}).join('')+'</dl></section>'+
            '<section class="mk-bloco"><h2>Descrição</h2>'+A.descricao.map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</section>'+
            (A.caracteristicas&&A.caracteristicas.length?'<section class="mk-bloco"><h2>Características</h2><ul class="mk-carac">'+A.caracteristicas.map(function(c){return '<li><svg class="icone"><use href="#i-ok"/></svg>'+esc(c)+'</li>'}).join('')+'</ul></section>':'')+
            '<p class="mk-aviso">O Agro Lampa divulga o anúncio. A negociação é feita direto com o anunciante.</p>'+
          '</div>'+
        '</div>'+
        (outros.length?'<section class="mk-outros"><h2>Outros anúncios</h2><div class="mk-grade">'+outros.map(card).join('')+'</div></section>':'')+
        '<div class="mk-voltar"><a class="btn btn-linha" href="marketplace.html">Ver todos os anúncios<svg class="icone"><use href="#i-seta"/></svg></a></div>'+
      '</div>'+
      '<dialog class="mk-tela" id="mk-tela" aria-label="Fotos"><img id="mk-tela-img" alt=""><button type="button" class="mk-seta ant" aria-label="Foto anterior">‹</button><button type="button" class="mk-seta prox" aria-label="Próxima foto">›</button><button type="button" class="mk-fechar" aria-label="Fechar">×</button></dialog>';

    var i=0,img=$('mk-principal'),cont=$('mk-contador'),tb=$('mk-thumbs'),tela=$('mk-tela'),telaImg=$('mk-tela-img');
    var ir=function(n){i=(n+F.length)%F.length;img.src=F[i];cont.textContent=(i+1)+' / '+F.length;telaImg.src=F[i];
      if(tb){[].forEach.call(tb.children,function(b){b.classList.toggle('ativo',+b.getAttribute('data-i')===i)});var at=tb.querySelector('.ativo');if(at)at.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'})}};
    pag.addEventListener('click',function(e){
      if(e.target.closest('.mk-seta.ant')){ir(i-1)}
      else if(e.target.closest('.mk-seta.prox')){ir(i+1)}
      else if(e.target.closest('.mk-thumb')){ir(+e.target.closest('.mk-thumb').getAttribute('data-i'))}
      else if(e.target.closest('#mk-ampliar')||e.target===img){telaImg.src=F[i];tela.showModal()}
      else if(e.target.closest('.mk-fechar')||e.target===tela){tela.close()}
    });
    document.addEventListener('keydown',function(e){if(!tela.open)return;if(e.key==='ArrowLeft')ir(i-1);if(e.key==='ArrowRight')ir(i+1)});
    var x0=null;img.parentNode.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    img.parentNode.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)ir(i+(d<0?1:-1));x0=null});
  }
})();
