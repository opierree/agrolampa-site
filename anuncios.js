/* Marketplace do Agro Lampa — anúncios.
   Cada anúncio tem sua página: anuncio.html?id=ID
   Para adicionar um item, copie um bloco e troque os dados. */
var MK_CATEGORIAS=[
  {id:"imoveis", nome:"Imóveis e terrenos"},
  {id:"maquinas", nome:"Máquinas e implementos"},
  {id:"veiculos", nome:"Veículos"},
  {id:"animais", nome:"Animais"},
  {id:"insumos", nome:"Insumos e produtos"}
];

var DPERIN_FOTO="https://www.dperinimoveis.com.br/exportacao/fotos/";

var ANUNCIOS=[
  {id:"terreno-estancia-cavalinno-analandia",
   cat:"imoveis", tipo:"Terreno em condomínio",
   titulo:"Terreno no Condomínio Estância Cavalinno",
   cidade:"Analândia - SP", bairro:"Estância Cavalinno",
   preco:230000, precoObs:"Aceita financiamento",
   destaques:[["Área total","420 m²"],["Metragem","14 x 30"],["Preço por m²","R$ 547,62"],["Finalidade","Residencial"]],
   descricao:[
     "Terreno à venda no Condomínio Estância Cavalinno, em Analândia. São 420 m² (14 x 30) para construir a sua casa em um ambiente tranquilo e seguro, cercado pela natureza da região.",
     "O condomínio tem portaria 24 horas, piscina, academia, espaço gourmet, quadras de beach tênis, tênis e poliesportiva, playground e salão de festas."
   ],
   caracteristicas:["Portaria 24h","Piscina","Academia","Espaço fitness","Espaço gourmet","Quadra de beach tênis","Quadra de tênis","Quadra poliesportiva","Playground","Salão de festas","Murado","Cerca","Rua asfaltada","Água encanada","Energia elétrica","Rede de esgoto"],
   fotos:["20261022T1235380300-150840260","20261022T1235280300-452508448","20261022T1235290300-459540858","20261022T1235360300-612936962","20261022T1235390300-488154167","20261022T1235380300-4873562","20261022T1235390300-526658716","20261022T1235410300-201132400","20261022T1235340300-742786620","20261022T1235360300-34481255","20261022T1235350300-522242356","20261022T1235320300-283231193","20261022T1235400300-47295599","20261022T1235340300-250057289","20261022T1235310300-910679144","20261022T1235320300-336132920","20261022T1235330300-959965295","20261022T1235350300-924430481","20261022T1235360300-436733043","20261022T1235400300-23845116","20261022T1235400300-824023606","20261022T1235410300-399855744","20261022T1235420300-109275422"].map(function(f){return DPERIN_FOTO+f+".jpg"}),
   vendedor:{nome:"Dperin Imóveis", logo:"img/parceiros/logo-dperin.jpg", parceiro:"dperin",
     detalhe:"Corretor responsável: Denis Perin · CRECI 153264F",
     whats:"5516992230298", whatsTxt:"(16) 99223-0298 · Denis",
     link:"https://www.dperinimoveis.com.br/258/imoveis/venda-area-estancia-cavalinno-analandia-sp", linkTxt:"Ver no site da Dperin", codigo:"Cód. 258"},
   publicado:"2026-12-04"}
];
