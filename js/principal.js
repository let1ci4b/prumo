// Comportamento padrão do site (faixa Essencial). Não precisa mexer: o número e a mensagem do WhatsApp ficam no <body>.
import { iniciarAcessibilidade } from './acessibilidade.js?v=1';

iniciarAcessibilidade();

// WhatsApp: todos os botões com a classe js-whats usam o número e a mensagem dos atributos data-whats e data-msg do <body>
const num = document.body.dataset.whats;
const msg = encodeURIComponent(document.body.dataset.msg || '');
document.querySelectorAll('.js-whats').forEach(a => { a.href = `https://wa.me/${num}${msg ? `?text=${msg}` : ''}`; });

// Barra do topo some ao descer e volta ao subir (fica parada se a pessoa pediu menos movimento)
const topo = document.querySelector('.topo');
if (topo && !document.documentElement.classList.contains('reduzido')) {
  let ultimo = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - ultimo) > 8) { topo.classList.toggle('escondido', y > ultimo && y > 200); ultimo = y; }
  }, { passive: true });
}

// Ano do rodapé
document.querySelectorAll('.js-ano').forEach(e => { e.textContent = new Date().getFullYear(); });
