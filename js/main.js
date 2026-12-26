// Portal DespertAya: menu do celular, entrada suave das seções e Espelho Heyoka.

// Marca que o JavaScript carregou: o CSS só esconde menu e seções quando isso é verdade.
document.documentElement.classList.add('js');

// ----- Menu do celular -----
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-links');

if (toggle && menu) {
  const setOpen = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };

  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));

  // Fecha ao escolher um link ou apertar Esc
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
}

// ----- Entrada suave ao rolar -----
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// ----- Espelho Heyoka (página Caminhos de Heyoka) -----
// RASCUNHO: provocações de exemplo; o Diogo pode trocar ou ampliar a lista.
const provocacoes = [
  'E se aquilo que mais te irrita no outro for justamente o que você ainda não aceitou em si?',
  'Qual certeza você defende com tanta força que nunca se permitiu questionar?',
  'Você busca a verdade ou apenas a confirmação do que já acredita?',
  'O que você chama de “meu jeito” é escolha ou é hábito?',
  'Se ninguém estivesse olhando, quem você seria hoje?',
  'De qual riso você tem mais medo: o dos outros ou o seu próprio?',
  'O que a sua pressa está tentando não sentir?',
  'Você ajuda para servir ou para ser visto como quem ajuda?',
  'Qual dor você mantém porque ela já virou identidade?',
  'E se o contrário do que você pensa também fosse verdade?',
  'O que você critica no mundo e ainda pratica em silêncio?',
  'Quando foi a última vez que você mudou de ideia — e gostou?',
];

const espelho = document.querySelector('.mirror-card');
const espelhoTexto = document.querySelector('.mirror-quote');
const espelhoBotao = document.querySelector('.mirror-button');
const espelhoContador = document.querySelector('.mirror-count');

if (espelho && espelhoTexto && espelhoBotao) {
  // Embaralha uma vez, para não repetir até passar por todas
  const ordem = provocacoes
    .map((texto) => ({ texto, peso: Math.random() }))
    .sort((a, b) => a.peso - b.peso)
    .map((item) => item.texto);
  let indice = -1;

  const mostrarProxima = () => {
    indice = (indice + 1) % ordem.length;
    espelho.classList.add('is-flipping');

    // Troca o texto no meio do giro, quando o cartão está de lado
    setTimeout(() => {
      espelhoTexto.textContent = ordem[indice];
      if (espelhoContador) {
        espelhoContador.textContent = `${indice + 1} de ${ordem.length}`;
      }
      espelho.classList.remove('is-flipping');
    }, 300);
  };

  espelhoBotao.addEventListener('click', mostrarProxima);
}
