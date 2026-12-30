import { useEffect, useRef, useState } from 'react';

// no celular, o menu nasce do botão; no computador, os links ficam sempre à mostra
export default function Menu() {
  const [aberto, setAberto] = useState(false);
  const botao = useRef(null);

  useEffect(() => {
    if (!aberto) return;
    const tecla = (e) => {
      if (e.key !== 'Escape') return;
      setAberto(false);
      botao.current.focus();
    };
    addEventListener('keydown', tecla);
    return () => removeEventListener('keydown', tecla);
  }, [aberto]);

  return (
    <>
      <button ref={botao} type="button" className="menu-botao" aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto((a) => !a)}>
        <span aria-hidden="true" /><span aria-hidden="true" />
        <span className="so-leitor">Menu</span>
      </button>
      <nav id="menu" className={aberto ? 'aberto' : ''} aria-label="Principal" onClick={(e) => e.target.closest('a') && setAberto(false)}>
        <a href="#projetos">Projetos</a>
        <a href="#sobre">Trajetória</a>
        <a href="#certificacoes">Certificações</a>
        <a href="#contato">Contato</a>
      </nav>
    </>
  );
}
