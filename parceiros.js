/* ====== PARCEIROS E CATEGORIAS: edite aqui ======
   Categoria sem empresa aparece como "em breve" na página de serviços.
   plano: "premium" (cartão grande no topo dos Serviços + faixa do topo)
          "destaque" (primeiro na categoria + faixa do topo)
          "parceiro" (na categoria)
   Para mudar de plano, troque só o campo "plano".
   Campos opcionais: logo (sem logo aparecem as iniciais), foto, whats, tel, insta, email, desde, seloTexto.
   pendente:true = ainda sem contato; o botão leva ao WhatsApp do Agro Lampa.
   Página de cada parceiro: parceiro.html?p=ID — usa endereco, placeId (Google Maps), horario, galeria e depoimentos. */
var CATEGORIAS = [
  {id:"construcao", nome:"Construção e reforma", icone:"capacete"},
  {id:"veiculos", nome:"Veículos", icone:"carro"},
  {id:"agropecuaria", nome:"Agropecuária e insumos", icone:"broto"},
  {id:"jardim", nome:"Jardim e paisagismo", icone:"arvore"},
  {id:"imoveis", nome:"Imóveis", icone:"casa"},
  {id:"alimentacao", nome:"Alimentação", icone:"talher"},
  {id:"transporte", nome:"Transporte e fretes", icone:"caminhao"},
  {id:"gas", nome:"Gás", icone:"botijao"},
  {id:"seguros", nome:"Seguros", icone:"escudo"},
  {id:"bebidas", nome:"Bebidas", icone:"caneca"},
  {id:"maquinas", nome:"Máquinas e implementos", icone:"trator"},
  {id:"rurais", nome:"Serviços rurais", icone:"cerca"}
];
var PARCEIROS = [
  {id:"dourado", endereco:"R. Rio Paraná, 555 – Jardim Jockei Club A, São Carlos/SP", placeId:"ChIJB9Rvwe1xuJQRxd1UVNoYgHg", horario:["Seg a sex: 7h às 18h", "Sábado: 8h às 13h", "Domingo: fechado"],
   nome:"Comercial Dourado", cat:"construcao", plano:"parceiro", fundador:true,
   seg:"Materiais de construção", resumo:"Materiais de construção em São Carlos: elétrica, hidráulica, ferramentas e utilidades.",
   servicos:["Elétrica","Hidráulica","Ferramentas","Utilidades"],
   logo:"img/parceiros/logo-comercial-dourado.jpg", cheio:true, tom:"#b23a2e",
   foto:"https://images.unsplash.com/photo-1581783898377-1c85bf937427?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Ferramentas de construção",
   whats:"5516996286301", whatsTxt:"(16) 99628-6301", tel:"+551633611579", telTxt:"(16) 3361-1579", insta:"comercialdourado_"},
  {id:"pallone", endereco:"Av. Bruno Ruggiero Filho, 160 – Parque Santa Felícia Jardim, São Carlos/SP", placeId:"ChIJRdHkly13uJQRslogcqqRL7M", horario:["Seg a sex: 9h às 18h", "Sábado e domingo: fechado"],
   nome:"Pallone Motors", cat:"veiculos", plano:"parceiro", fundador:true, desde:1980,
   seg:"Venda de veículos", resumo:"Loja de veículos em São Carlos, vendendo carros desde 1980.",
   servicos:["Venda de veículos"],
   logo:"img/parceiros/logo-pallone-motors.jpg", cheio:true, tom:"#2b2b2b",
   foto:"https://images.unsplash.com/photo-1761738217531-44a249d1dc87?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Carro à venda em showroom",
   whats:"5516996125200", whatsTxt:"(16) 99612-5200", insta:"pallonemotors"},
  {id:"lb", endereco:"R. Nove de Julho, 1895 – Centro, São Carlos/SP", placeId:"ChIJY2kn6DF3uJQRH2icBaGWEkg", horario:["Seg a sex: 8h30 às 17h30", "Sábado e domingo: fechado"],
   nome:"L.B. Seguros", cat:"seguros", plano:"parceiro", fundador:true,
   seg:"Administradora e corretora de seguros", resumo:"L.B. Administradora e Corretora de Seguros, em São Carlos.",
   servicos:["Corretagem de seguros","Administração de seguros"],
   logo:"img/parceiros/logo-lb-seguros.jpg", tom:"#1f2b3a",
   foto:"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Assinatura de documento",
   tel:"+551633727200", telTxt:"(16) 3372-7200",
   materia:{
     titulo:"LB Seguros: há mais de 40 anos protegendo São Carlos, do carro da família à frota do campo",
     chamada:"Fomos conhecer a LB Seguros e mostrar como ela pode proteger quem vive do campo.",
     capa:"https://unsplash.com/photos/aAAXPgwyMtc/download?w=900",
     foto:"img/parceiros/lb-entrevista.jpg", fotoLegenda:"Agro Lampa em conversa com a LB Seguros, no escritório da Rua Nove de Julho.",
     fotoCampo:"https://images.unsplash.com/photo-1500937386664-56d1dfef3854?fm=jpg&q=75&w=900&auto=format&fit=crop",
     html:'<p class="mt-lide">Para quem procura uma seguradora de confiança, o Agro Lampa foi conhecer de perto a <strong>LB Seguros</strong>, uma das mais tradicionais de São Carlos. Lá conversamos sobre a história da empresa e os segmentos que ela atende.</p>'+
       '<h3>Quatro décadas de mercado</h3>'+
       '<p>A LB atua <strong>há mais de 40 anos</strong> em São Carlos e conta hoje com uma carteira de <strong>mais de 5 mil clientes</strong>. A empresa trabalha com todos os segmentos de seguro, no Brasil e no exterior:</p>'+
       '<ul class="mt-chips"><li>Automóveis</li><li>Frotas e caminhões</li><li>Empresarial</li><li>Rodovias</li><li>Grandes obras</li><li class="ag">Agro</li></ul>'+
       '[[FOTO]]'+
       '<h3>E o agro com isso?</h3>'+
       '<p>Quem vive do campo sabe que um imprevisto pode custar uma safra inteira de trabalho: uma máquina parada, um caminhão acidentado no escoamento ou um problema na sede pesam no caixa, justamente na hora em que não dá para parar.</p>'+
       '<p>Como a LB já trabalha com frotas, caminhões, empresas e o próprio agro, o produtor consegue concentrar a proteção do negócio num só lugar. Vale levar para a conversa:</p>'+
       '<ul class="mt-lista"><li><b>Caminhões e frota</b> que levam a produção até a cooperativa, o armazém ou o comprador.</li><li><b>Máquinas e equipamentos</b>: tratores, colheitadeiras e implementos.</li><li><b>Propriedade e estrutura</b>: sede, galpões, armazéns e instalações.</li><li><b>Veículos do dia a dia</b>: a caminhonete e o carro entre a cidade e o sítio.</li><li><b>O negócio rural</b>, com a mesma lógica dos seguros empresariais.</li></ul>'+
       '[[CAMPO]]'+
       '<p>Cada propriedade tem uma realidade. O caminho é contar para a LB o que você precisa proteger e montar uma proposta sob medida.</p>'
   }},
  {id:"tc", nome:"TC Construtora", cat:"construcao", plano:"parceiro", fundador:true,
   seg:"Construindo sonhos, realizando futuros", resumo:"Construtora de São Carlos. “Construindo sonhos, realizando futuros.”",
   servicos:["Construção"],
   logo:"img/parceiros/logo-tc-construtora.jpg", tom:"#8a6a3a",
   foto:"img/parceiros/tc-fachada.jpg", fotoAlt:"Fachada de casa moderna com garagem, projeto da TC Construtora",
   whats:"5516991946536", whatsTxt:"(16) 99194-6536", insta:"tcconstrutora.sc"},
  {id:"lampa", endereco:"R. Rio Paraná, 531 – Jardim Jockei Club A, São Carlos/SP", placeId:"ChIJBXejde5wuJQRJ_W1_VJRJjI", horario:["Segunda: fechado", "Ter a sex: 14h às 20h", "Sábado: 9h às 20h", "Domingo: 9h às 19h"],
   nome:"Bar do Lampa", cat:"bebidas", plano:"parceiro", fundador:true, desde:2004,
   seg:"Cervejaria e depósito de bebidas", resumo:"Cervejaria Bar do Lampa, em São Carlos desde 2004.",
   servicos:["Cervejaria","Depósito de bebidas"],
   logo:"img/parceiros/logo-bar-do-lampa.png", tom:"#a0791f",
   foto:"https://images.unsplash.com/photo-1535958636474-b021ee887b13?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Copos de cerveja gelada",
   whats:"5516991787430", whatsTxt:"(16) 99178-7430", insta:"bardolampa"},
  {id:"flora", endereco:"Atende em São Carlos e região", semMapa:true, galeria:["img/parceiros/flora-1.jpg", "img/parceiros/flora-2.jpg", "img/parceiros/flora-3.jpg"],
   nome:"Flora Souza", cat:"jardim", plano:"parceiro", seloTexto:"42 anos de tradição",
   seg:"Paisagismo e irrigação", resumo:"Paisagismo e irrigação em São Carlos: execução e manutenção de jardins, com 42 anos de tradição.",
   servicos:["Paisagismo","Irrigação","Execução de jardins","Manutenção"],
   logo:"img/parceiros/logo-flora.jpg", cheio:true, tom:"#3d6b2a", foto:"img/parceiros/flora-1.jpg", fotoAlt:"Jardim com palmeiras feito pela Flora Souza",
   whats:"5516997610311", whatsTxt:"(16) 99761-0311 · Aguinaldo"},
  {id:"jbjs", nome:"JB&JS Pisos", cat:"construcao", plano:"parceiro",
   seg:"Pisos de concreto polido e granilite", resumo:"Especializada em pisos de concreto polido e granilite em São Carlos: execução, limpeza e recuperação. Também vende produtos Spartan, como cera acrílica, selador e removedor de cera.",
   servicos:["Concreto polido","Granilite","Limpeza e recuperação de pisos","Produtos Spartan"],
   endereco:"Av. Capitão Luiz Brandão, 2150 – Jardim Santa Maria II, São Carlos/SP · CEP 13568-450",
   logo:"img/parceiros/logo-jbjs.jpg", cheio:true, tom:"#6a6a66", foto:"https://images.unsplash.com/photo-1772300704502-410f0fbd43bb?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Galpão com piso de concreto polido",
   whats:"5516996210506", whatsTxt:"(16) 99621-0506 · (16) 99207-7271", tel:"+551634135504", telTxt:"(16) 3413-5504"},
  {id:"pilla", nome:"Pilla & Pilla", cat:"construcao", plano:"parceiro",
   seg:"Design em madeiras", resumo:"Soluções em madeira: pergolados, decks, forros e coberturas. Peça seu orçamento pelo link da empresa.",
   servicos:["Pergolados","Decks","Forros","Coberturas"],
   logo:"img/parceiros/logo-pilla.png", tom:"#8a5a2a", foto:"https://images.unsplash.com/photo-1783927409957-95ccd8261d01?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Pergolado de madeira em área externa",
   insta:"pilladesignmadeiras", site:"https://acesse.one/Otaviopilla"},
  {id:"kjr", nome:"KJR Diagnóstico Especializado", cat:"maquinas", plano:"parceiro", desde:2015,
   seg:"Manutenção de máquinas pesadas", resumo:"Empresa de São Carlos especializada na manutenção, reforma e comercialização de produtos para máquinas pesadas e equipamentos dos setores de mineração, siderurgia e ferrovias. Especialista em Caterpillar, faz também locação (rental) e atende SP, MG, PR e RJ. Fundada em 2015.",
   servicos:["Especialista em Caterpillar","Manutenção de máquinas pesadas","Reforma de equipamentos","Locação (rental)","Venda de produtos para máquinas","Atende SP, MG, PR e RJ"],
   endereco:"R. Carlos Mariguela, 51 – Jardim Jockei Club A, São Carlos/SP · CEP 13565-810",
   logo:"img/parceiros/logo-kjr.jpg", tom:"#7a5a1a", foto:"https://images.unsplash.com/photo-1523848309072-c199db53f137?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Escavadeiras em área de mineração",
   tel:"+5519992727084", telTxt:"(19) 99272-7084", insta:"kjrdiagnostico"},
  {id:"lote33", nome:"LOTE33 Café Artesanal", cat:"agropecuaria", plano:"parceiro",
   seg:"Café artesanal e micro-torrefação em Torrinha/SP", resumo:"Produtor de café artesanal com micro-torrefação própria na zona rural de Torrinha/SP, a cerca de 10 minutos do centro. Torra fresca toda semana. Agende uma visita aos cafezais e uma degustação dos cafés L33. Torrinha tem o selo de Indicação Geográfica do INPI para o seu café arábica.",
   servicos:["Café artesanal","Micro-torrefação","Torra fresca toda semana","Visita aos cafezais","Degustação"],
   endereco:"Estrada do Matadouro – Zona rural, Torrinha/SP · CEP 17360-000", placeId:"ChIJQ6kvTE1zx5QREsrKyJWzA34", horario:["Todos os dias: 9h às 17h"],
   logo:"img/parceiros/logo-lote33.jpg", cheio:true, tom:"#4a3b30", foto:"https://images.unsplash.com/photo-1654815439629-5e93cb7f74a1?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Pé de café com frutos maduros",
   tel:"+5519981166072", telTxt:"(19) 98116-6072", insta:"lote33_cafe", site:"https://lote33.demo.cleverlabs.com.br/"},
  {id:"azevedo", endereco:"R. Dom Pedro II, 2461 – Vila Monteiro, São Carlos/SP", placeId:"ChIJ25gc34J3uJQRWAw2mxXoPbE", horario:["Seg a sex: 8h às 18h", "Sábado: 8h às 13h", "Domingo: fechado"],
   nome:"Azevedo Estética Automotiva", cat:"veiculos", plano:"parceiro", desde:2014,
   seg:"Estética automotiva", resumo:"Lavagem, polimento e estética automotiva em São Carlos. R. Dom Pedro II, 2461 – Vila Monteiro. Seg a sex 8h–18h, sáb 8h–13h.",
   servicos:["Lavagem","Polimento","Estética automotiva"],
   logo:"img/parceiros/logo-azevedo.jpg", cheio:true, tom:"#1f3a5a", foto:"https://images.unsplash.com/photo-1762933855598-273a51b47649?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Carro sendo lavado com espuma",
   whats:"5516992456052", whatsTxt:"(16) 99245-6052", insta:"azevedoesteticaauto",
   materia:{
     titulo:"Azevedo Estética Automotiva: há mais de 10 anos cuidando de cada detalhe do seu veículo, da cidade ao campo",
     capa:"img/parceiros/azevedo-fachada.jpg",
     foto:"img/parceiros/azevedo-entrevista-2.jpg", fotoLegenda:"Agro Lampa com a Alessandra, na Azevedo Estética Automotiva.",
     fotoCampo:"img/parceiros/azevedo-lavagem.jpg",
     html:'<p class="mt-lide">O Agro Lampa foi conhecer de perto a <strong>Azevedo Estética Automotiva</strong>, que atua há <strong>mais de dez anos</strong> em São Carlos. Lá fomos recebidos pela Alessandra, que mostrou como funciona o trabalho da equipe, com direito a um cafezinho na caneca da casa.</p>'+
       '<h3>Cuidado por dentro e por fora</h3>'+
       '<p>A Azevedo trabalha com a parte estética do veículo, cuidando da pintura e do interior:</p>'+
       '<ul class="mt-chips"><li>Vitrificação</li><li>Polimento e cristalização</li><li>Polimento de farol</li><li class="ag">Higienização com ozônio</li><li>Lavagem de bancos</li></ul>'+
       '<p>O cuidado com o verniz preserva a pintura e dá mais qualidade e vida ao veículo.</p>'+
       '[[FOTO]]'+
       '<h3>Antes e depois na prática</h3>'+
       '<p>Para mostrar o resultado, a equipe recebeu uma <strong>Chevrolet S10</strong> e fez o serviço completo, com lavagem e higienização interna. Como diz a equipe: <em>“cada veículo e cada cliente tem uma necessidade diferente”</em>, e a Azevedo está pronta para atender as particularidades de cada um.</p>'+
       '[[CAMPO]]'+
       '<h3>E o agro com isso?</h3>'+
       '<p>A caminhonete de quem vive do campo trabalha pesado: estrada de terra, poeira, barro e lama. O interior também sofre, com o pó e o cheiro entrando nos bancos, tapetes e no ar-condicionado. Para esses veículos, vale pensar em:</p>'+
       '<ul class="mt-lista"><li><b>Higienização interna com ozônio</b>, que vai além da limpeza dos bancos e cuida do ar dentro da cabine.</li><li><b>Lavagem de bancos</b>, para tirar a sujeira impregnada no tecido.</li><li><b>Polimento e vitrificação</b>, que ajudam a proteger a pintura do sol forte e da sujeira do dia a dia.</li><li><b>Polimento de farol</b>, para recuperar a visibilidade nas estradas rurais à noite.</li></ul>'+
       '<p>Além do uso, um veículo bem cuidado também conserva valor na hora de vender ou trocar.</p>'+
       '<h3>Como agendar</h3>'+
       '<p>O primeiro passo é uma avaliação: mande uma mensagem no WhatsApp, agende um horário e leve o veículo até a Azevedo para a equipe ver o que ele precisa.</p>'
   }},
  {id:"om", endereco:"R. Rio Araguaia, 246 – Jardim Jockei Club A, São Carlos/SP", placeId:"ChIJqfhZj-twuJQRx0RoWJA_rRI",
   nome:"OM Baterias", cat:"veiculos", plano:"parceiro",
   seg:"Baterias automotivas", resumo:"Baterias automotivas em São Carlos. R. Rio Araguaia, 246 – Jardim Jockei Club A.",
   servicos:["Baterias automotivas"],
   logo:"img/parceiros/logo-om.jpg", cheio:true, tom:"#c0392b", foto:"https://images.unsplash.com/photo-1765211003026-f7666ea3a948?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Bateria automotiva em close",
   whats:"5516992710450", whatsTxt:"(16) 99271-0450", insta:"ombaterias"},
  {id:"scaninha", endereco:"Av. Santa Gianna Beretta Molla, 163 – Parque dos Pássaros, São Carlos/SP", placeId:"ChIJL10i56h5goERvJunzr8M4gM", horario:["Seg a sex: 8h às 18h", "Sábado e domingo: fechado"],
   nome:"Scaninha Auto Peças", cat:"veiculos", plano:"parceiro",
   seg:"Auto peças para caminhões", resumo:"Loja de auto peças para caminhões, especializada em Scania. Vende também online, com entrega, e aceita pedidos pelo direct do Instagram. Av. Santa Gianna Beretta Molla, 163 – Parque dos Pássaros.",
   servicos:["Peças para caminhões","Peças Scania","Vendas online","Entregas"],
   logo:"img/parceiros/logo-scaninha.jpg", cheio:true, tom:"#2b3440", foto:"https://images.unsplash.com/photo-1670509295484-df0c2512fec4?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Caminhão na estrada",
   whats:"5516982510101", whatsTxt:"(16) 98251-0101", insta:"scaninha.autopecas", site:"https://www.facebook.com/Scaninha-auto-pe%C3%A7as-117157583024185"},
  {id:"dperin", endereco:"Av. Prof. Luis Augusto de Oliveira, 91, sala 18 – Vila Marina, São Carlos/SP", placeId:"ChIJJbP6aFN3uJQR9pNPYzdPy9k", horario:["Seg a sex: 9h às 19h", "Sábado: 9h às 13h", "Domingo: fechado"],
   nome:"Dperin Imóveis", cat:"imoveis", plano:"parceiro",
   seg:"Imobiliária", resumo:"Imobiliária em São Carlos. Av. Prof. Luis Augusto de Oliveira, 91, sala 18 – Vila Marina.",
   servicos:["Compra e venda de imóveis"],
   logo:"img/parceiros/logo-dperin.jpg", tom:"#5a4a3a", foto:"https://images.unsplash.com/photo-1741156386380-0236c72eb6f9?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Chaves de casa nova",
   tel:"+551633074385", telTxt:"(16) 3307-4385"},
  {id:"e2", endereco:"Av. Prof. Luis Augusto de Oliveira, 91, sala 18 – Vila Marina, São Carlos/SP", placeId:"ChIJV0H9WSlxuJQRm_D3WfVOANw", horario:["Seg a sex: 8h às 18h", "Sábado: 8h às 12h", "Domingo: fechado"],
   nome:"Imobiliária E2", cat:"imoveis", plano:"parceiro",
   seg:"Imobiliária", resumo:"Imobiliária em São Carlos, no Edifício Avenida Plaza (Av. Prof. Luis Augusto de Oliveira, 91, sala 18 – Vila Marina). Agendamento de visita online, processo 100% digital, simuladores de financiamento e assistência jurídica gratuita.",
   servicos:["Compra de imóveis","Lançamentos","Cadastro do seu imóvel","Simulação de financiamento","Assistência jurídica gratuita","Processo 100% digital"],
   logo:"img/parceiros/logo-e2.jpg", tom:"#3a4a5a", foto:"https://images.unsplash.com/photo-1560518883-ce09059eeffa?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Chaves de casa",
   whats:"5516988039514", whatsTxt:"(16) 98803-9514", insta:"imobiliariae2", site:"https://imobiliariae2.com.br"},
  {id:"donadriano", endereco:"R. 15 de Novembro, 1330 – Centro, São Carlos/SP", placeId:"ChIJA6JlAid3uJQRE7uxvwEVe0I", horario:["Seg a sex: 11h às 14h", "Sábado: 11h às 15h", "Domingo: fechado"],
   nome:"Don Adriano Eventos e Restaurante", cat:"alimentacao", plano:"parceiro",
   seg:"Restaurante e eventos", resumo:"Restaurante com almoço de segunda a sábado e espaço para eventos sociais e corporativos, no Centro de São Carlos (R. 15 de Novembro, 1330). Faça seu orçamento.",
   servicos:["Almoço de segunda a sábado","Eventos sociais","Eventos corporativos","Orçamento de eventos"],
   logo:"img/parceiros/logo-donadriano.jpg", tom:"#8a4a2a", foto:"https://images.unsplash.com/photo-1707274860723-52233290a977?fm=jpg&q=80&w=900&auto=format&fit=crop", fotoAlt:"Prato de arroz e feijão",
   whats:"5516996158373", whatsTxt:"(16) 99615-8373", insta:"don.eventos.restaurante"},
  {id:"sbgas", endereco:"R. Rio Tapajós, 546 – Jockey Clube, São Carlos/SP · CEP 13565-080", horario:["Segunda a segunda: 8h às 21h"],
   nome:"SB Gás Revenda", cat:"gas", plano:"parceiro",
   seg:"Revenda de gás de cozinha", resumo:"Revenda de gás de cozinha (GLP) no Jockey Clube, em São Carlos. Atende de segunda a segunda, das 8h às 21h. Faça seu pedido pelo WhatsApp.",
   servicos:["Gás de cozinha (GLP)","Pedidos pelo WhatsApp","Segunda a segunda"],
   logo:"img/parceiros/logo-sbgas.jpg", foto:"https://upload.wikimedia.org/wikipedia/commons/2/2f/Botij%C3%A3o_de_g%C3%A1s.jpg", fotoAlt:"Botijão de gás de cozinha", tom:"#1f3a7a",
   whats:"5516993409597", whatsTxt:"(16) 99340-9597", site:"https://www.facebook.com/p/SB-G%C3%81S-Revenda-61574834645581/"},
  {id:"daniel", endereco:"R. Rio Araguaia – Jardim Jockei Club A, São Carlos/SP", placeId:"ChIJA4Ji4JNxuJQRcXcGD7aLDYM", horario:["Atende 24 horas, todos os dias"],
   nome:"Daniel Transportes", cat:"transporte", plano:"parceiro",
   seg:"Fretes e carretos", resumo:"Fretes e carretos em São Carlos, com atendimento 24 horas. Jardim Jockei Club A.",
   servicos:["Fretes","Carretos"],
   tom:"#5a5a3a", logo:"img/parceiros/logo-daniel.jpg", foto:"img/parceiros/daniel-frota.jpg", fotoAlt:"Strada e van da Daniel Transportes", galeria:["img/parceiros/daniel-frota-vertical.jpg"],
   whats:"5516992835668", whatsTxt:"(16) 99283-5668"},
  {id:"west", nome:"West Transportes", cat:"transporte", plano:"parceiro", desde:2004,
   seg:"Fretamento e transporte executivo", resumo:"West Transportes e Fretamento, de São Carlos, no mercado desde 2004. Transporte corporativo, fretamento, turismo, transfer de aeroporto e eventos em todo o estado de São Paulo, com foco no interior. Cadastrada no Cadastur e na ARTESP.",
   servicos:["Fretamento para empresas","Transfer de aeroporto","Turismo e viagens em grupo","Transporte para eventos"],
   endereco:"São Carlos/SP · atende todo o estado de SP", semMapa:true,
   logo:"img/parceiros/logo-west.jpg", tom:"#1f2b3a", foto:"img/parceiros/west-van.jpg", fotoAlt:"Van da West Transportes no embarque do aeroporto", galeria:["img/parceiros/west-van-quadrada.jpg"],
   whats:"5516988127909", whatsTxt:"(16) 98812-7909", insta:"west.transportes", site:"https://westtransportes.com.br",
   materia:{
     titulo:"West Transportes: há mais de duas décadas levando empresas, eventos e viajantes com conforto, de São Carlos para todo o estado",
     capa:"img/parceiros/west-capa.jpg",
     foto:"img/parceiros/west-entrevista.jpg", fotoLegenda:"Agro Lampa na West Transportes, ao lado de uma das vans da frota.",
     fotoCampo:"img/parceiros/west-interior.jpg",
     html:'<p class="mt-lide">Qualidade e conforto em cada viagem. O Agro Lampa foi conhecer de perto a <strong>West Transportes</strong>, de São Carlos, que está <strong>há mais de duas décadas</strong> no transporte corporativo e virou referência em mobilidade e turismo na cidade e na região.</p>'+
       '<h3>Frota moderna e equipe certificada</h3>'+
       '<p>A West tem <strong>frota moderna</strong>, com vans executivas confortáveis, e uma <strong>equipe altamente treinada e certificada</strong>. A empresa atende:</p>'+
       '<ul class="mt-chips"><li>Fretamento para empresas</li><li>Transfer premium para aeroportos</li><li>Turismo e viagens em grupo</li><li>Transporte para eventos</li><li class="ag">Suporte bilíngue</li></ul>'+
       '<p>O <strong>suporte bilíngue</strong> é um diferencial para quem recebe clientes, parceiros ou visitantes de fora do país.</p>'+
       '[[FOTO]]'+
       '<h3>Cada detalhe pensado</h3>'+
       '<p>A West atende empresas, eventos e clientes que buscam um serviço profissional e confiável. Por dentro, as vans têm poltronas estofadas e iluminação interna, porque, como mostra o vídeo, <em>“cada detalhe é pensado”</em> para a viagem ser tranquila e eficiente.</p>'+
       '[[CAMPO]]'+
       '<h3>E o agro com isso?</h3>'+
       '<p>O agro também viaja, e muito. Para quem vive do campo ou trabalha com ele, um transporte confiável resolve situações do dia a dia:</p>'+
       '<ul class="mt-lista"><li><b>Feiras e eventos do setor</b>: levar a equipe, clientes ou um grupo de produtores a feiras agropecuárias, dias de campo e exposições, todos juntos e sem preocupação com estrada e estacionamento.</li><li><b>Compradores e visitantes de fora</b>: buscar no aeroporto quem vem conhecer a propriedade, a cooperativa ou a empresa, com suporte bilíngue quando o visitante é estrangeiro.</li><li><b>Equipes e colaboradores</b>: transporte organizado de funcionários entre a cidade e a fazenda ou a empresa.</li><li><b>Viagens técnicas e em grupo</b>: visitas a outras propriedades, usinas e centros de pesquisa da região.</li></ul>'+
       '<h3>Como contratar</h3>'+
       '<p>Para orçar uma viagem, um transfer ou um fretamento, é só falar com a equipe da West pelo WhatsApp. A empresa sai de São Carlos e atende todo o estado de São Paulo.</p>'
   }}
];
