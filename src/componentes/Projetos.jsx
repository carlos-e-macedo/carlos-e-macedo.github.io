import { useEffect, useRef, useState } from 'react';
import { projetos } from '../dados.js';

// Desenho do projeto: os passos se ligam um a um quando entram na tela
function Diagrama({ passos, fluxo }) {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const olho = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisivel(true); olho.disconnect(); }
    }, { threshold: 0.3 });
    olho.observe(ref.current);
    return () => olho.disconnect();
  }, []);

  const Lista = fluxo ? 'ol' : 'ul';
  return (
    <div ref={ref} className={`diagrama${fluxo ? ' fluxo' : ''}${visivel ? ' visivel' : ''}`}>
      <p>Minha atuação</p>
      <Lista>
        {passos.map(([nome, nota], i) => (
          <li key={nome} style={{ '--i': i }}>
            <strong>{nome}</strong>
            {nota && <span>{nota}</span>}
          </li>
        ))}
      </Lista>
    </div>
  );
}

export default function Projetos() {
  const [[atual, lado], setAba] = useState([0, 1]);
  const barra = useRef(null);
  const [traco, setTraco] = useState({ x: 0, w: 0 });

  // o traço laranja mede a aba escolhida e desliza até ela
  useEffect(() => {
    const medir = () => {
      const botao = barra.current.querySelectorAll('button')[atual];
      setTraco({ x: botao.offsetLeft, w: botao.offsetWidth });
    };
    medir();
    const olho = new ResizeObserver(medir);
    barra.current.querySelectorAll('button').forEach((b) => olho.observe(b));
    olho.observe(barra.current);
    return () => olho.disconnect();
  }, [atual]);

  return (
    <section className="secao largura" id="projetos" aria-labelledby="t-projetos">
      <h2 id="t-projetos">Projetos em destaque</h2>
      {/* abas simples, como em Skills; o projeto escolhido abre logo abaixo */}
      <div className="abas abas-linha" ref={barra}>
        {projetos.map((item, i) => (
          <button type="button" key={item.cliente} aria-pressed={i === atual} aria-controls={`projeto-${i}`} onClick={() => i !== atual && setAba([i, i > atual ? 1 : -1])}>{item.titulo}</button>
        ))}
        <span className="traco" aria-hidden="true" style={{ transform: `translateX(${traco.x}px) scaleX(${traco.w / 100})` }} />
      </div>
      {/* os seis ficam na página, só um aparece: assim leitores automáticos encontram todos */}
      {projetos.map((p, i) => (
        <article className="projeto" id={`projeto-${i}`} key={p.cliente} hidden={i !== atual} style={{ '--de': `${lado * 56}px` }}>
          <div className="projeto-texto">
            <p className="cliente">{p.cliente}</p>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
            {p.premio && (
              <div className="premio-linha">
                <p className="premio">{p.premio}</p>
                {p.link && <a href={p.link[0]} target="_blank" rel="noreferrer">{p.link[1]}</a>}
              </div>
            )}
            <ul className="etiquetas">{p.tec.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <Diagrama passos={p.passos} fluxo={p.fluxo} />
        </article>
      ))}
    </section>
  );
}
