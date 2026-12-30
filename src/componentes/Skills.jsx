import { useEffect, useRef, useState } from 'react';
import { skills } from '../dados.js';

const logos = {
  React: 'react', 'React Native': 'react', 'Node.js': 'nodejs', TypeScript: 'typescript', JavaScript: 'javascript',
  Java: 'java', Python: 'python', MySQL: 'mysql', GitLab: 'gitlab', 'GitHub Actions': 'github', Git: 'git',
  'Azure DevOps': 'azuredevops', Linux: 'linux', 'Claude Code': 'claude', Codex: 'chatgpt', MCP: 'mcp', Plugins: 'plugins', Agents: 'agents', Subagents: 'subagents', 'Orquestração de IA': 'orquestracao', 'Skills customizadas (.md)': 'markdown',
  'UI5 (SAP Fiori)': 'sap', HTML: 'html5', CSS: 'css3', PHP: 'php', 'CI/CD': 'cicd', GitHub: 'github', 'VPS (servidores virtuais)': 'vps', JSON: 'json', 'SAP Business AI': 'sap', 'SAP MDK': 'sap', 'Integration Suite': 'sap', 'SAP Gateway': 'sap', 'RFC': 'sap', Neo: 'sap', 'SAP Mobile Services': 'sap', 'S/4HANA': 'sap', 'ChaRM': 'sap', 'Workflow Management': 'sap', 'Task Center': 'sap', 'My Inbox': 'sap', 'Event Mesh': 'sap', SOAManager: 'sap', 'Arquitetura de soluções': 'solucoes', 'Regras de negócio': 'regras', 'Integração de sistemas': 'sistemas', OData: 'odata', REST: 'rest', SOAP: 'soap', HANA: 'sap', SQL: 'sql', 'SQL Server': 'sqlserver', 'Spring Boot': 'spring', Bootstrap: 'bootstrap', 'ABAP clássico': 'sap', 'SAP RAP': 'sap', 'Clean Core': 'sap', 'ECC (on-premise)': 'sap', 'SAP CAP': 'sap', CDS: 'sap', 'HANA Cloud': 'sap',
  'Build Process Automation': 'sap', 'Build Apps': 'sap', 'Work Zone': 'sap', XSUAA: 'sap', 'Cloud Foundry': 'sap',
  'Cloud Connector': 'sap', 'API Management': 'sap', 'SAP Cloud Integration': 'sap', 'Joule Studio': 'sap', 'SAP BTP': 'sap', 
};

// ilustrações da unDraw (uso livre), todas no mesmo estilo e laranja
// ícones de traço, usados quando a skill não tem logo próprio
const genericos = new Set(['agents', 'cicd', 'json', 'odata', 'orquestracao', 'plugins', 'regras', 'rest', 'sistemas', 'soap', 'solucoes', 'sql', 'subagents', 'vps']);
const artes = {
  'Front-end': 'frontend', 'Back-end': 'backend', Arquitetura: 'arquitetura', 'Integração': 'integracao', Infraestrutura: 'infra', 'Banco de dados': 'banco', 'Automação': 'automacao', DevOps: 'devops', IA: 'ia',
};

export default function Skills() {
  const [[aberta, lado], setAba] = useState([0, 1]);
  const barra = useRef(null);
  const [traco, setTraco] = useState({ x: 0, w: 0 });

  // o traço laranja mede a aba escolhida e desliza até ela, como em Projetos
  useEffect(() => {
    const medir = () => {
      const botao = barra.current.querySelectorAll('button')[aberta];
      setTraco({ x: botao.offsetLeft, w: botao.offsetWidth });
    };
    medir();
    const olho = new ResizeObserver(medir);
    barra.current.querySelectorAll('button').forEach((b) => olho.observe(b));
    olho.observe(barra.current);
    return () => olho.disconnect();
  }, [aberta]);

  return (
    <section className="secao largura" id="skills" aria-labelledby="t-skills">
      <h2 id="t-skills">Skills</h2>
      <div className="abas abas-linha" ref={barra}>
        {skills.map(([area], i) => (
          <button type="button" key={area} aria-pressed={i === aberta} aria-controls={`skills-${i}`} onClick={() => i !== aberta && setAba([i, i > aberta ? 1 : -1])}>{area}</button>
        ))}
        <span className="traco" aria-hidden="true" style={{ transform: `translateX(${traco.x}px) scaleX(${traco.w / 100})` }} />
      </div>
      {/* todas as listas ficam na página, para leitores automáticos */}
      {skills.map(([area, itens], i) => (
        <div className="skill-painel" id={`skills-${i}`} key={area} hidden={i !== aberta} style={{ '--de': `${lado * 56}px` }}>
          <img className="skill-arte" src={`/artes/${artes[area]}.svg`} alt="" />
          <ul aria-label={area}>
            {[...itens].sort((a, b) => (logos[b] === 'sap') - (logos[a] === 'sap')).map((nome, n) => (
              <li key={nome} style={{ '--i': n }}>
                {logos[nome]
                  ? <img className={genericos.has(logos[nome]) ? 'generico' : undefined} src={`/logos/${logos[nome]}.svg`} alt="" width="36" height="36" />
                  : <svg className="skill-ponto" viewBox="0 0 36 36" aria-hidden="true"><path d="M13 10l-8 8 8 8M23 10l8 8-8 8" /></svg>}
                {nome}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
