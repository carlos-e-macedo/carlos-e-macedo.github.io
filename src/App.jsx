import { useEffect } from 'react';
import { certificacoes, modelos } from './dados.js';
import rolagemSuave from './rolagem.js';
import puxador from './puxador.js';
import Contatos from './componentes/Contatos.jsx';
import Clientes from './componentes/Clientes.jsx';
import Skills from './componentes/Skills.jsx';
import Menu from './componentes/Menu.jsx';
import Projetos from './componentes/Projetos.jsx';

export default function App() {
  useEffect(rolagemSuave, []);
  useEffect(puxador, []);

  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>

      <header className="capa" id="topo">
        <div className="barra largura">
          <a className="marca" href="#topo">Carlos Oliveira</a>
          <Menu />
        </div>

        <div className="topo largura">
          <div className="topo-texto">
            <h1><span>Olá, sou o Carlos.</span> Desenvolvo sites, aplicativos e soluções SAP.</h1>
            <p>Sou desenvolvedor full stack pleno e consultor técnico SAP BTP/BAIP na Lab2dev. Faço as telas, o que funciona por trás delas, as integrações e a implantação.</p>
            <div className="acoes">
              <a className="botao" href="#projetos">Ver projetos</a>
              <a className="botao vazado" href="#contato">Quero um site ou aplicativo</a>
              <a className="botao vazado" href="/curriculo-carlos-oliveira.pdf" download>Baixar currículo</a>
            </div>
          </div>
          <figure className="retrato">
            <img src="/carlos-topo.jpg" width="1040" height="1040" alt="Carlos Oliveira de braços cruzados, com camiseta roxa da Lab2dev" />
          </figure>
        </div>
      </header>

      <main id="conteudo">
        <Projetos />

        <Clientes />

        <section className="secao largura" aria-labelledby="t-apps">
          <h2 id="t-apps">Trabalhos independentes</h2>
          <article className="app">
            <img className="app-banner" src="/apps/mercado-verde/banner.png" width="1024" height="500" alt="Banner do Mercado Verde" loading="lazy" />
            <div className="app-corpo">
              <div className="app-nome">
                <img src="/apps/mercado-verde/icone.png" width="56" height="56" alt="" />
                <h3>Mercado Verde</h3>
              </div>
              <p>Conecta compradores e vendedores do setor agrícola. Cada um registra vendas e pagamentos e mantém o histórico em um só lugar, algo que antes ficava espalhado. Comecei codando à mão e depois desenvolvi com orquestração de IA.</p>
              <ul className="etiquetas"><li>React Native</li><li>Node.js</li><li>MySQL</li><li>VPS</li><li>Linux</li></ul>
              <div className="lojas">
                <a className="selo" href="https://play.google.com/store/apps/details?id=com.mercadoverde.app" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                    <path fill="#00d2ff" d="M3 2.5v19l10-9.5z" />
                    <path fill="#00e676" d="M3 2.5 13 12l3.2-3.1L4.6 2.3C4 2 3.400 2 3 2.500z" />
                    <path fill="#ffce00" d="m16.200 8.900-3.200 3.100 3.200 3.100 4-2.300c1-.6 1-1.200 0-1.800z" />
                    <path fill="#ff3a44" d="M3 21.500c.4.5 1 .5 1.600.2l11.600-6.600L13 12z" />
                  </svg>
                  <span><small>Disponível no</small>Google Play</span>
                </a>
                {/* publicado na App Store; falta só o endereço para virar link */}
                <span className="selo">
                  <svg viewBox="0 0 16 16" width="26" height="26" aria-hidden="true" fill="currentColor">
                    <path d="M11.200.2c.1 1-.3 1.900-.9 2.600-.6.7-1.600 1.300-2.500 1.200-.1-.9.3-1.900.9-2.500C9.300.8 10.400.3 11.200.2Zm2.9 11.2c-.4 1-.6 1.400-1.200 2.300-.8 1.200-1.800 2.600-3.100 2.600-1.200 0-1.500-.8-3-.7-1.600 0-1.900.8-3.100.7-1.300 0-2.300-1.300-3-2.500C-1.400 10.700-.5 6.200 1.600 4.900c1-.7 2.300-1 3.300-.6.900.3 1.500.8 2.3.8.8 0 1.300-.4 2.4-.8 1.300-.4 2.700 0 3.700 1.2-3 1.700-2.600 5.500.8 5.900Z" />
                  </svg>
                  <span><small>Disponível na</small>App Store</span>
                </span>
              </div>
            </div>
          </article>
        </section>

        <Skills />

        <section className="secao largura ia" aria-labelledby="t-ia">
          <div className="ia-topo">
            <div>
              <h2 id="t-ia">IA no dia a dia</h2>
              <p className="ia-resumo">Aplico IA com orquestração de agentes para entregar mais rápido, com qualidade e segurança para o cliente.</p>
            </div>
            <ul className="ia-dupla" aria-label="Ferramentas de IA">
              <li><img src="/logos/claude.svg" alt="" width="96" height="96" />Claude</li>
              <li className="ia-seta" aria-hidden="true"><svg viewBox="0 0 96 72"><path d="M14 26C30 6 66 6 82 26M82 12v14H68" /><path className="volta" d="M82 46C66 66 30 66 14 46M14 60V46h14" /></svg></li>
              <li><img src="/logos/chatgpt.svg" alt="" width="96" height="96" />ChatGPT</li>
            </ul>
          </div>
          <ol className="ia-cartoes">
            <li><img src="/logos/conversa.svg" alt="" width="40" height="40" /><h3>Contextualizar a IA</h3><p>Explico à IA as regras e o que o cliente precisa.</p></li>
            <li><img src="/logos/regras.svg" alt="" width="40" height="40" /><h3>Entender a regra de negócio</h3><p>Entendo o problema do cliente e a solução que vamos entregar.</p></li>
            <li><img src="/logos/solucoes.svg" alt="" width="40" height="40" /><h3>Separar as etapas</h3><p>Divido entre agentes principais e subagentes, cada um com uma função: entender, estruturar, construir, testar e documentar.</p></li>
            <li><img src="/logos/orquestracao.svg" alt="" width="40" height="40" /><h3>Orquestrar os agentes</h3><p>Coordeno os agentes que executam cada etapa.</p></li>
          </ol>
        </section>

        <section className="secao largura sobre" id="sobre" aria-labelledby="t-sobre">
          <h2 id="t-sobre">Trajetória</h2>
          <ol tabIndex={0} aria-label="Linha do tempo por ano">
            <li>
              <h3>2021</h3>
              <ul>
                <li><strong>Fev</strong><p>Curso técnico em Informática na FIEB.</p></li>
              </ul>
            </li>
            <li>
              <h3>2022</h3>
              <ul>
                <li><strong>Nov</strong><p>Treinamento de SAP ABAP (390 horas).</p></li>
                <li><strong>Dez</strong><p>Trainee de Integração na Lab2dev (SAP API Management).</p></li>
              </ul>
            </li>
            <li>
              <h3>2023</h3>
              <ul>
                <li><strong>Set</strong><p>Jornada Discovering SAP Business Technology Platform.</p></li>
              </ul>
            </li>
            <li>
              <h3>2024</h3>
              <ul>
                <li><strong>Fev</strong><p>Jornada Develop and Automate with SAP Build.</p></li>
                <li><strong>Mar</strong><p>Efetivado: Analista e Desenvolvedor de Software. Função: Consultor Técnico SAP BTP.</p></li>
                <li><strong>Out</strong><p>2º lugar no SAP Hack2Build, com o CleanCo (IA).</p></li>
              </ul>
            </li>
            <li>
              <h3>2025</h3>
              <ul>
                <li><strong>Mar</strong><p>Jornada de SAP RAP na Lab2learn.</p></li>
                <li><strong>Jul</strong><p>Início de Análise e Desenvolvimento de Sistemas na Fatec.</p></li>
              </ul>
            </li>
            <li>
              <h3>2026</h3>
              <ul>
                <li><strong>Jun</strong><p>Promovido a Pleno.</p></li>
                <li><strong>Jul</strong><p>Certificação SAP Solution Architect (SAP BTP).</p></li>
                <li><strong>Dez</strong><p>Certificação SAP Joule Studio Developer.</p></li>
              </ul>
            </li>
          </ol>
        </section>

        <section className="secao largura" id="certificacoes" aria-labelledby="t-cert">
          <h2 id="t-cert">Certificações</h2>
          <div className="certs">
            {certificacoes.map((c) => (
              <article key={c.url}>
                <header>
                  <img src="/logos/sap.svg" alt={c.emissor} width="72" height="36" />
                  <h3>{c.nome}</h3>
                </header>
                <div className="cert-corpo">
                  <p>{c.descricao}</p>
                  <dl>
                    <div><dt>Emitida</dt><dd>{c.emitida}</dd></div>
                    {c.validade && <div><dt>Válida até</dt><dd>{c.validade}</dd></div>}
                  </dl>
                  <a href={c.url} target="_blank" rel="noopener">Verificar no Credly</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="faixa-azul" aria-labelledby="t-atuo">
          <div className="largura">
            <h2 id="t-atuo">Como eu atuo</h2>
            <dl className="modelos">
              {modelos.map(([nome, texto]) => (
                <div key={nome}><dt>{nome}</dt><dd>{texto}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="faixa-azul contato" id="contato" aria-labelledby="t-contato">
          <div className="largura">
            <h2 id="t-contato">Vamos conversar?</h2>
            <p>Precisa de um site ou aplicativo, ou quer falar sobre uma vaga? Escolha como falar comigo.</p>
            <Contatos />
          </div>
        </section>
      </main>

    </>
  );
}
