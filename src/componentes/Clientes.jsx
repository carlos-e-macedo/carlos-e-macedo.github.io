import { clientes } from '../dados.js';

export default function Clientes() {
  // a segunda cópia existe só para a volta não ter emenda.
  // a pedido, a faixa anda mesmo com "reduzir movimento" ligado; no computador ela para com o mouse em cima
  const itens = [...clientes, ...clientes];

  return (
    <section className="clientes" aria-label="Clientes">
      <p className="clientes-legenda">Clientes em que atuei via Lab2dev</p>
      <div className="carrossel">
        <ul>
          {itens.map(([nome, logo], i) => (
            <li key={i} aria-hidden={i >= clientes.length || undefined}>
              <img src={`/logos/${logo}`} alt={nome} title={nome} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
