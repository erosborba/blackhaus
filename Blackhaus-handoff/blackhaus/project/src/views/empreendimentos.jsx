// Blackhaus — Empreendimentos
function Empreendimentos() {
  const [selected, setSelected] = useState("e1");
  const dev = BH_DATA.DEVS.find(d => d.id === selected);

  return (
    <div className="ep" data-screen-label="Empreendimentos">
      <header className="ep__hd">
        <div>
          <h1 className="ep__title serif">Empreendimentos</h1>
          <div className="ep__sub">4 empreendimentos ativos · 520 unidades · 214 disponíveis · base de conhecimento atualizada</div>
        </div>
        <div className="ep__hd-r">
          <Btn variant="ghost" size="md" icon={<I.Filter size={13}/>}>Filtrar</Btn>
          <Btn variant="ai" size="md" icon={<I.Sparkle size={13}/>}>Importar PDF</Btn>
          <Btn variant="primary" size="md" icon={<I.Plus size={13}/>}>Novo empreendimento</Btn>
        </div>
      </header>

      <div className="ep__body">
        <aside className="ep__list">
          {BH_DATA.DEVS.map(d => (
            <button
              key={d.id}
              className={cx("ep__item", d.id === selected && "is-active")}
              onClick={() => setSelected(d.id)}
            >
              <div className="ep__item-img" style={{background: d.image}}/>
              <div className="ep__item-m">
                <div className="ep__item-n">{d.name}</div>
                <div className="ep__item-s">{d.neighborhood}</div>
                <div className="ep__item-tags">
                  <Chip tone={d.statusTone} soft>{d.status}</Chip>
                  <span className="ep__item-p mono">{d.unitsAvailable}/{d.units}</span>
                </div>
              </div>
            </button>
          ))}
        </aside>

        <div className="ep__main">
          <div className="ep__cover" style={{background: dev.image}}>
            <div className="ep__cover-overlay"/>
            <div className="ep__cover-content">
              <Chip tone={dev.statusTone}>{dev.status}</Chip>
              <h2 className="ep__cover-name serif">{dev.name}</h2>
              <div className="ep__cover-meta">
                <span><I.MapPin size={12}/> {dev.neighborhood}</span>
                <span>·</span>
                <span>{dev.developer}</span>
                <span>·</span>
                <span>Entrega {dev.delivery}</span>
              </div>
            </div>
          </div>

          <div className="ep__grid">
            <div className="ep__box">
              <div className="caps">Visão geral</div>
              <div className="ep__kv">
                <Field2 k="Unidades" v={dev.units}/>
                <Field2 k="Disponíveis" v={`${dev.unitsAvailable} un.`} highlight/>
                <Field2 k="Faixa de preço" v={`R$ ${(dev.priceFrom/1000).toFixed(0)}k – R$ ${(dev.priceTo/1000000).toFixed(2)}M`}/>
                <Field2 k="Entrega" v={dev.delivery}/>
                <Field2 k="Incorporadora" v={dev.developer}/>
              </div>
            </div>

            <div className="ep__box">
              <div className="caps">Tipologias</div>
              <div className="ep__typos">
                {dev.typologies.map(t => (
                  <div className="ep__typo" key={t}>
                    <div className="ep__typo-plan">
                      <svg viewBox="0 0 100 80" width="100%" height="100%">
                        <rect x="2" y="2" width="96" height="76" fill="none" stroke="rgba(217,149,88,0.35)" strokeWidth="1"/>
                        <rect x="8" y="8" width="40" height="30" fill="rgba(217,149,88,0.08)" stroke="rgba(217,149,88,0.3)"/>
                        <rect x="52" y="8" width="40" height="30" fill="rgba(217,149,88,0.05)" stroke="rgba(217,149,88,0.3)"/>
                        <rect x="8" y="42" width="84" height="30" fill="rgba(217,149,88,0.04)" stroke="rgba(217,149,88,0.3)"/>
                        <line x1="50" y1="8" x2="50" y2="38" stroke="rgba(217,149,88,0.3)"/>
                      </svg>
                    </div>
                    <div className="ep__typo-l">{t}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ep__box ep__box--wide">
              <div className="caps">Diferenciais</div>
              <div className="ep__diffs">
                {dev.highlights.map(h => (
                  <div className="ep__diff" key={h}>
                    <span className="ep__diff-dot"/>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ep__box ep__box--ai ai-glow">
              <div className="ep__ai-hd">
                <span className="ai-chip"><span className="ai-orb"/>Base de conhecimento da IA</span>
                <Chip tone="ok" soft>sincronizada</Chip>
              </div>
              <div className="ep__ai-body">
                A IA consulta <strong>{dev.docs || 18} documentos</strong>, <strong>{dev.materials || 12} materiais comerciais</strong> e <strong>{(dev.faq || [1,2,3]).length + 14} FAQs</strong> para responder sobre este empreendimento. Conteúdo extraído automaticamente de PDFs, tabelas e memoriais.
              </div>
              <div className="ep__ai-stats">
                <div><span className="mono">97%</span><span>cobertura</span></div>
                <div><span className="mono">128</span><span>consultas / 30d</span></div>
                <div><span className="mono">4</span><span>lacunas</span></div>
              </div>
            </div>

            <div className="ep__box">
              <div className="caps">FAQ</div>
              <div className="ep__faqs">
                {(dev.faq || [
                  {q:"Qual a data de entrega?", a:dev.delivery},
                  {q:"Aceita FGTS?", a:"Sim, dentro das regras SFH."},
                  {q:"Tem vaga de garagem?", a:"Sim, uma vaga por unidade."},
                ]).map((f, i) => (
                  <div className="ep__faq" key={i}>
                    <div className="ep__faq-q">{f.q}</div>
                    <div className="ep__faq-a">{f.a}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ep__box">
              <div className="caps">Materiais</div>
              <div className="ep__mats">
                {["Book comercial.pdf","Memorial descritivo.pdf","Planta 2 dorm.pdf","Tabela de preços.xlsx","Vídeo tour 360°","Folder fachada"].map((m,i) => (
                  <div className="ep__mat" key={i}>
                    <div className="ep__mat-ico"><I.File size={14}/></div>
                    <div className="ep__mat-n">{m}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field2({ k, v, highlight }) {
  return (
    <div className="ep__kv-row">
      <span className="ep__kv-k">{k}</span>
      <span className={cx("ep__kv-v", highlight && "ep__kv-v--hi")}>{v}</span>
    </div>
  );
}

window.Empreendimentos = Empreendimentos;
