// Links internos (#secao) deslizam até o destino.
// Feito em JS porque o navegador pula direto quando as animações do sistema estão desligadas.
export default function rolagemSuave() {
  let quadro = 0;
  const parar = () => cancelAnimationFrame(quadro);

  const clicar = (e) => {
    const link = e.target.closest?.('a[href^="#"]');
    if (!link || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const id = link.getAttribute('href').slice(1);
    const alvo = id && document.getElementById(id);
    if (!alvo) return;
    e.preventDefault();
    parar();

    const inicio = window.scrollY;
    const margem = parseFloat(getComputedStyle(alvo).scrollMarginTop) || 0;
    const limite = document.documentElement.scrollHeight - window.innerHeight;
    const fim = Math.max(0, Math.min(limite, inicio + alvo.getBoundingClientRect().top - margem));
    const duracao = Math.min(1100, 500 + Math.abs(fim - inicio) * 0.12);
    const comeco = performance.now();

    const passo = (agora) => {
      const t = Math.min(1, (agora - comeco) / duracao);
      const suave = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
      window.scrollTo({ top: inicio + (fim - inicio) * suave, behavior: 'instant' });
      if (t < 1) quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);

    history.pushState(null, '', `#${id}`);
    // o foco acompanha, para quem navega pelo teclado
    if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
    alvo.focus({ preventScroll: true });
  };

  document.addEventListener('click', clicar);
  // se a pessoa rolar ou tocar na tela, a animação solta o controle
  window.addEventListener('wheel', parar, { passive: true });
  window.addEventListener('touchstart', parar, { passive: true });

  return () => {
    parar();
    document.removeEventListener('click', clicar);
    window.removeEventListener('wheel', parar);
    window.removeEventListener('touchstart', parar);
  };
}
