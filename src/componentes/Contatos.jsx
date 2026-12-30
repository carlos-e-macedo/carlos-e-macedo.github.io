import { useEffect, useRef } from 'react';
import { contato } from '../dados.js';

// botão ímã: puxa de leve na direção do mouse; só com mouse e sem "reduzir movimento"
function useIma() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const mover = (e) => {
      const r = el.parentElement.getBoundingClientRect(); // o pai não se mexe
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const perto = Math.abs(dx) < r.width / 2 + 60 && Math.abs(dy) < r.height / 2 + 60;
      el.style.translate = perto ? `${(dx / (r.width / 2 + 60)) * 8}px ${(dy / (r.height / 2 + 60)) * 6}px` : '';
    };
    addEventListener('pointermove', mover, { passive: true });
    return () => removeEventListener('pointermove', mover);
  }, []);
  return ref;
}

const assunto = 'Contato pelo seu portfólio';
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${contato.email}&su=${encodeURIComponent(assunto)}`;

const icones = {
  email: (
    <>
      <path fill="#4285f4" d="M1.1 14h2.5V7.9L0 5.2v7.700c0 .6.5 1.100 1.100 1.100Z" />
      <path fill="#34a853" d="M12.4 14h2.500c.6 0 1.100-.5 1.100-1.100V5.200l-3.600 2.700V14Z" />
      <path fill="#fbbc04" d="M12.4 3v4.900L16 5.200V3.800c0-1.300-1.500-2.100-2.500-1.300L12.4 3Z" />
      <path fill="#ea4335" d="M3.6 7.900V3L8 6.300 12.4 3v4.900L8 11.200 3.600 7.900Z" />
      <path fill="#c5221f" d="M0 3.800v1.400l3.600 2.700V3L2.500 2.500C1.500 1.700 0 2.500 0 3.800Z" />
    </>
  ),
  whatsapp: <path d="M8 1a7 7 0 0 0-6 10.6L1 15l3.5-.9A7 7 0 1 0 8 1Zm0 1.3a5.7 5.7 0 1 1-2.9 10.6l-.3-.2-2 .5.5-1.9-.2-.3A5.7 5.7 0 0 1 8 2.3Zm-2 2.5c-.3 0-.9.4-.9 1.400 0 2.2 2.800 5 5.100 5 .9 0 1.500-.6 1.500-1.200v-.4l-1.700-.8-.7.9c-1.200-.4-2.200-1.400-2.700-2.400l.7-.9-.7-1.600H6Z" />,
  linkedin: <path d="M0 1.1C0 .5.5 0 1.2 0h13.6c.7 0 1.2.5 1.2 1.1v13.8c0 .6-.5 1.1-1.2 1.1H1.2C.5 16 0 15.5 0 14.9V1.1ZM4.9 13.4V6.2H2.5v7.2h2.4ZM3.7 5.2c.8 0 1.4-.6 1.4-1.3 0-.7-.5-1.2-1.3-1.2s-1.4.5-1.4 1.2.5 1.3 1.3 1.3Zm4.9 8.2v-4c0-.2 0-.4.1-.6.2-.4.6-.9 1.2-.9.9 0 1.2.7 1.2 1.6v3.9h2.4V9.3c0-2.2-1.2-3.3-2.8-3.3-1.300 0-1.800.7-2.100 1.200V6.200H6.200v7.200h2.400Z" />,
  github: <path d="M8 0a8 8 0 0 0-2.5 15.6c.4.1.5-.2.5-.4v-1.5c-2 .4-2.500-.5-2.700-.9-.1-.2-.5-.9-.8-1.100-.3-.2-.7-.5 0-.5.6 0 1.100.6 1.200.8.7 1.200 1.900.9 2.300.7.1-.5.300-.9.500-1.100-1.800-.2-3.600-.9-3.600-4 0-.9.300-1.600.8-2.100-.1-.2-.4-1 .1-2.100 0 0 .7-.2 2.200.8a7.400 7.400 0 0 1 4 0c1.500-1 2.200-.8 2.200-.8.4 1.100.2 1.900.1 2.100.5.6.8 1.300.8 2.100 0 3.100-1.900 3.800-3.700 4 .3.300.6.700.6 1.500v2.200c0 .2.100.5.600.4A8 8 0 0 0 8 0Z" />,
};

export default function Contatos() {
  const ima = useIma();
  const links = [
    ['email', 'Enviar e-mail', gmail],
    ['whatsapp', 'Conversar no WhatsApp', contato.whatsapp && `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent('Olá, Carlos! Vi seu portfólio.')}`],
    ['linkedin', 'LinkedIn', contato.linkedin],
    ['github', 'GitHub', contato.github],
  ].filter(([, , url]) => url);

  return (
    <ul className="contatos">
      {links.map(([id, rotulo, url]) => (
        <li key={id}>
          <a ref={id === 'whatsapp' ? ima : undefined} className={`botao contato-${id}`} href={url} target="_blank" rel="noopener">
            <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true">{icones[id]}</svg>
            {rotulo}
          </a>
        </li>
      ))}
    </ul>
  );
}
