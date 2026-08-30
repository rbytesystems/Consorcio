let atual=0;
const slides=document.querySelectorAll('.slide');
const pontos=document.querySelectorAll('.ponto');

function mostrarSlide(n){
  if(n>=slides.length) atual=0;
  else if(n<0) atual=slides.length-1;
  else atual=n;
  slides.forEach(s=>s.classList.remove('ativo'));
  pontos.forEach(p=>p.classList.remove('ativo-ponto'));
  slides[atual].classList.add('ativo');
  pontos[atual].classList.add('ativo-ponto');
}
function mudarSlide(d){mostrarSlide(atual+d);}
setInterval(()=>mudarSlide(1),5000);

function abrirMenu(){
  const nav=document.getElementById('menu');
  nav.style.display=nav.style.display==='flex'?'none':'flex';
}

function filtrar(categoria,botao){
  document.querySelectorAll('.filtro').forEach(b=>b.classList.remove('ativo-filtro'));
  botao.classList.add('ativo-filtro');
  document.querySelectorAll('.card').forEach(card=>{
    card.style.display=(categoria==='todos'||card.classList.contains(categoria))?'block':'none';
  });
}

function simular(tipo){
  const select=document.getElementById('tipo');
  const opcoes=[...select.options];
  const encontrada=opcoes.find(o=>tipo.toLowerCase().includes(o.value.toLowerCase()) && o.value);
  if(encontrada) select.value=encontrada.value;
  document.getElementById('simulacao').scrollIntoView({behavior:'smooth'});
}

document.getElementById('formulario').addEventListener('submit',function(e){
  e.preventDefault();
  const nome=document.getElementById('nome').value;
  const telefone=document.getElementById('telefone').value;
  const tipo=document.getElementById('tipo').value;
  const valor=document.getElementById('valor').value;
  const mensagem=`Olá! Meu nome é ${nome}. Tenho interesse em uma simulação de ${tipo}. Valor desejado: R$ ${valor}. Meu WhatsApp: ${telefone}`;
  const numeroWhatsApp='5531999999999'; // ALTERE PARA O NÚMERO REAL
  window.open('https://wa.me/'+numeroWhatsApp+'?text='+encodeURIComponent(mensagem),'_blank');
});
