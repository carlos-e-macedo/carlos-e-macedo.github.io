// puxador de rolagem que flutua por cima da página, no lugar da barra nativa.
// só no computador: no toque a rolagem do aparelho já é por cima.
export default function puxador() {
  if (!matchMedia('(pointer: fine)').matches) return;

  const pagina = document.documentElement;
  const el = document.createElement('div');
  el.className = 'puxador';
  el.setAttribute('aria-hidden', 'true');
  document.body.append(el);
  pagina.classList.add('sem-barra');

  const medidas = () => {
    const altura = Math.max(48, (innerHeight * innerHeight) / pagina.scrollHeight);
    return { altura, curso: innerHeight - altura - 4, rolavel: pagina.scrollHeight - innerHeight };
  };

  const posicionar = () => {
    const { altura, curso, rolavel } = medidas();
    el.hidden = rolavel <= 0;
    el.style.height = `${altura}px`;
    el.style.transform = `translateY(${rolavel > 0 ? (scrollY / rolavel) * curso : 0}px)`;
  };

  const arrastar = (inicio) => {
    inicio.preventDefault();
    const y0 = inicio.clientY;
    const rolagem0 = scrollY;
    el.setPointerCapture(inicio.pointerId);
    const mover = (e) => {
      const { curso, rolavel } = medidas();
      scrollTo({ top: rolagem0 + ((e.clientY - y0) / curso) * rolavel, behavior: 'instant' });
    };
    const soltar = () => {
      el.removeEventListener('pointermove', mover);
      el.removeEventListener('lostpointercapture', soltar);
    };
    el.addEventListener('pointermove', mover);
    el.addEventListener('lostpointercapture', soltar);
  };

  el.addEventListener('pointerdown', arrastar);
  addEventListener('scroll', posicionar, { passive: true });
  addEventListener('resize', posicionar);
  const observador = new ResizeObserver(posicionar);
  observador.observe(document.body);
  posicionar();

  return () => {
    removeEventListener('scroll', posicionar);
    removeEventListener('resize', posicionar);
    observador.disconnect();
    el.remove();
    pagina.classList.remove('sem-barra');
  };
}
