import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Atom, BookOpen, Check, ChevronDown, CircleHelp, Crosshair, Eye, ExternalLink, Filter, Gauge, HeartPulse, Layers3, Plus, Search, Shield, Sparkles, Swords, Trash2, X, Zap } from 'lucide-react';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');
const blank = { name: '', image_url: '', verse: '', tier: '', speed: '', attack_potency: '', durability: '', intelligence: '', abilities: [], ability_descriptions: {}, ability_gifs: {}, description: '' };
const TIER_GROUPS = [
  { label:'Tier 11 · Hipoverso', options:[['11-C','Hipoverso baixo'],['11-B','Hipoverso'],['11-A','Hipoverso alto']] },
  { label:'Tier 10 · Humano', options:[['10-C','Abaixo da média humana'],['10-B','Humano'],['10-A','Atleta']] },
  { label:'Tier 9 · Super-humano', options:[['9-C','Nível de rua'],['9-B','Parede'],['9-A','Edifício pequeno']] },
  { label:'Tier 8 · Urbano', options:[['8-C','Edifício'],['High 8-C','Edifício grande'],['8-B','Quarteirão'],['8-A','Múltiplos quarteirões']] },
  { label:'Tier 7 · Nuclear', options:[['Low 7-C','Cidade pequena'],['7-C','Cidade'],['High 7-C','Cidade grande'],['Low 7-B','Cidade pequena'],['7-B','Cidade'],['7-A','Montanha'],['High 7-A','Montanha grande']] },
  { label:'Tier 6 · Tectônico', options:[['6-C','Ilha'],['High 6-C','Ilha grande'],['Low 6-B','País pequeno'],['6-B','País'],['High 6-B','País grande'],['6-A','Continente'],['High 6-A','Vários continentes']] },
  { label:'Tier 5 · Subestelar', options:[['5-C','Lua'],['Low 5-B','Planeta pequeno'],['5-B','Planeta'],['5-A','Planeta grande'],['High 5-A','Anã marrom']] },
  { label:'Tier 4 · Estelar', options:[['Low 4-C','Estrela pequena'],['4-C','Estrela'],['High 4-C','Estrela grande'],['4-B','Sistema solar'],['4-A','Múltiplos sistemas solares']] },
  { label:'Tier 3 · Cósmico', options:[['3-C','Galáxia'],['3-B','Múltiplas galáxias'],['3-A','Universo'],['High 3-A','Universo alto']] },
  { label:'Tier 2 · Multiversal', options:[['Low 2-C','Universo+'],['2-C','Multiverso baixo'],['2-B','Multiverso'],['2-A','Multiverso+']] },
  { label:'Tier 1 · Dimensões superiores', options:[['Low 1-C','Multiverso complexo baixo'],['1-C','Multiverso complexo'],['High 1-C','Multiverso complexo alto'],['1-B','Hiperverso'],['High 1-B','Hiperverso alto'],['Low 1-A','Exterior baixo'],['1-A','Exterior'],['High 1-A','Exterior alto'],['High 1-A+','Exterior alto+']] },
  { label:'Tier 0', options:[['0','Ilimitado (Boundless)']] }
];
const TIER_INFO = Object.fromEntries(TIER_GROUPS.flatMap(g => g.options.map(([code,label]) => [code,label])));
const SPEED_OPTIONS = [
  'Imóvel','Humano abaixo da média','Humano médio','Humano atlético','Pico humano','Super-humano',
  'Subsônico','Subsônico+','Transônico','Supersônico','Supersônico+','Hipersônico','Hipersônico+',
  'Hipersônico de alta velocidade','Hipersônico alto+','Massivamente hipersônico','Massivamente hipersônico+',
  'Sub-relativístico','Sub-relativístico+','Relativístico','Relativístico+','Velocidade da luz','FTL','FTL+',
  'Massivamente FTL','Massivamente FTL+','Velocidade infinita','Imensurável','Onipresente'
];
const INTELLIGENCE_OPTIONS = [
  'Mindless · sem mente','Instinctive · instintiva','Animalistic · animalística','High Animalistic · animalística alta',
  'Below Average · abaixo da média','Average · média','Above Average · acima da média','Gifted · talentoso',
  'Genius · gênio','Extraordinary Genius · gênio extraordinário','Supergenius · supergênio',
  'Nigh-Omniscient · quase onisciente','Omniscient · onisciente'
];
const ABILITY_INFO = {
  'Magia de destruição':'Magia ofensiva usada para causar dano ou destruir alvos. O alcance depende da técnica e da versão do personagem.',
  'Venuzdonoa':'Espada de Anos descrita como capaz de destruir a razão e as leis que sustentam um alvo ou fenômeno.',
  'Ressurreição':'Permite retornar à vida após a morte, conforme as condições e limites mostrados na obra.',
  'Magia de origem':'Magia ligada à origem de um ser; pode afetar sua existência e permitir que Anos retorne após ser derrotado.',
  'Limitless':'Técnica inata que manipula o espaço em escala precisa, incluindo a barreira conhecida como Infinito.',
  'Seis Olhos':'Aprimora a percepção e o controle de energia amaldiçoada, permitindo uso extremamente eficiente das técnicas.',
  'Vazio Infinito':'Expansão de domínio que sobrecarrega o alvo com informação e limita sua capacidade de agir.',
  'Técnica reversa':'Converte energia amaldiçoada em energia positiva para regeneração e outras aplicações.',
  'Grande Sábio':'Habilidade de análise e processamento que auxilia Rimuru com avaliações, cálculos e orientação.',
  'Predador':'Permite absorver alvos e analisar ou adquirir propriedades e habilidades, respeitando as condições da obra.',
  'Ultimate Skills':'Habilidades de alto nível com efeitos próprios; o resultado depende da habilidade específica registrada.',
  'Absorção e análise':'Absorve ou examina alvos e propriedades para aprender sobre eles e, em alguns casos, reproduzir capacidades.',
  'I Am Atomic':'Técnica de Cid que concentra poder mágico e o libera em um ataque de grande alcance.',
  'Controle de mana':'Permite moldar e concentrar mana para reforçar o corpo, atacar e executar técnicas mágicas.',
  'Esgrima':'Combate com espada baseado em técnica, timing, leitura do oponente e reforço físico.',
  'Ocultação de presença':'Reduz sinais perceptíveis do usuário para se esconder ou se aproximar sem ser notado.',
  'Manipulação vetorial':'Controla a direção e a magnitude de vetores, alterando fenômenos como movimento, impacto e fluxo.',
  'Reflexão':'Redireciona automaticamente vetores que entram no alcance do poder, conforme as condições estabelecidas na obra.',
  'Asas negras e brancas':'Manifestações de poder usadas por Accelerator em fases avançadas; seus efeitos variam conforme a forma e a cena.'
};
function tierCode(value='') { return value.match(/(?:\b(?:Low|High)\s+)?\b\d(?:-[A-C])?\+?/i)?.[0]?.replace(/\s+/g,' ').replace(/\b(low|high)\b/gi, word=>word[0].toUpperCase()+word.slice(1)) || ''; }
function tierMeaning(value='') { const code=tierCode(value); return TIER_INFO[code] || 'Tier não definido'; }
function TierSelect({ value, onChange }) { return <select value={value || ''} onChange={e=>onChange(e.target.value)}><option value="">Não definido</option>{value && !TIER_INFO[value] && <option value={value}>{value} · atual</option>}{TIER_GROUPS.map(group=><optgroup label={group.label} key={group.label}>{group.options.map(([code,label])=><option value={code} key={code}>{code} — {label}</option>)}</optgroup>)}</select>; }
function SimpleSelect({ value, onChange, options }) { return <select value={value || ''} onChange={e=>onChange(e.target.value)}><option value="">Não definido</option>{value && !options.includes(value) && <option value={value}>{value} · atual</option>}{options.map(option=><option value={option} key={option}>{option}</option>)}</select>; }

function App() {
  const [characters, setCharacters] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  const [query, setQuery] = useState(''); const [verseFilter, setVerseFilter] = useState('Todos os versos');
  const [view, setView] = useState(null); const [modal, setModal] = useState(false); const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blank); const [abilityText, setAbilityText] = useState(''); const [openAbility, setOpenAbility] = useState(null); const [saving, setSaving] = useState(false); const [toast, setToast] = useState('');

  async function load() { setLoading(true); try { const r = await fetch(`${API}/api/characters`); const data = await r.json(); if (!r.ok) throw new Error(data.error || 'Falha ao carregar fichas.'); setCharacters(data); setError(''); } catch (e) { setError(e.message || 'Não consegui conectar à API.'); } finally { setLoading(false); } }
  useEffect(() => { load(); }, []);
  const verses = useMemo(() => ['Todos os versos', ...new Set(characters.map(c => c.verse).filter(Boolean))], [characters]);
  const filtered = useMemo(() => characters.filter(c => (verseFilter === 'Todos os versos' || c.verse === verseFilter) && `${c.name} ${c.verse} ${c.tier}`.toLowerCase().includes(query.toLowerCase())), [characters, query, verseFilter]);
  const notice = (s) => { setToast(s); window.setTimeout(() => setToast(''), 2800); };
  const startCreate = () => { setEditing(null); setForm(blank); setAbilityText(''); setModal(true); };
  const startEdit = (c) => { setEditing(c); setForm({ ...blank, ...c }); setAbilityText((c.abilities || []).map(a => `${a} | ${c.ability_descriptions?.[a] || ABILITY_INFO[a] || ''} | ${c.ability_gifs?.[a] || ''}`).join('\n')); setModal(true); };
  async function submit(e) {
    e.preventDefault(); setSaving(true); setError('');
    const entries = abilityText.split('\n').map(line => line.split('|').map(x => x.trim())).filter(parts => parts[0]);
    const payload = { ...form, abilities: entries.map(parts => parts[0]), ability_descriptions: Object.fromEntries(entries.filter(parts => parts[1]).map(parts => [parts[0], parts[1]])), ability_gifs: Object.fromEntries(entries.filter(parts => parts[2]).map(parts => [parts[0], parts[2]])) };
    try { const r = await fetch(`${API}/api/characters${editing ? `/${editing.id}` : ''}`, { method: editing ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); const result = await r.json(); if (!r.ok) throw new Error(result.error || 'Não foi possível salvar.'); setModal(false); await load(); if (view && editing) setView(result); notice(editing ? 'Ficha atualizada.' : 'Personagem adicionado ao arquivo.'); }
    catch (e2) { setError(e2.message); } finally { setSaving(false); }
  }
  async function remove(c) { if (!window.confirm(`Excluir ${c.name} do arquivo?`)) return; try { const r = await fetch(`${API}/api/characters/${c.id}`, { method: 'DELETE' }); if (!r.ok) { const d = await r.json(); throw new Error(d.error || 'Falha ao excluir.'); } setView(null); await load(); notice('Ficha removida.'); } catch (e) { setError(e.message); } }
  const imageFallback = (e) => { e.currentTarget.style.display = 'none'; };

  return <div className="app">
    <header className="top-nav"><a className="brand" href="#top" onClick={() => setView(null)}><span className="brand-icon"><Atom size={19}/></span><span>POWER<span>INDEX</span><small>CHARACTER DATABASE</small></span></a><nav><button className={!view ? 'nav-link selected' : 'nav-link'} onClick={() => setView(null)}>Arquivo</button><a className="nav-link nav-muted" href="#about">Sobre</a></nav><button className="add-button" onClick={startCreate}><Plus size={17}/> <span>Novo personagem</span></button></header>
    <main id="top">
      {view ? <section className="profile-page">
        <button className="back-link" onClick={() => setView(null)}><ArrowLeft size={16}/> Voltar ao arquivo</button>
        <div className="profile-hero"><div className="profile-art"><div className="art-glow"/><img src={view.image_url} alt={view.name} onError={imageFallback}/><span className="art-label">CHARACTER FILE / {String(view.id).slice(0, 8).toUpperCase()}</span></div><div className="profile-summary"><div className="kicker"><span className="live-dot"/> PERFIL DE PERSONAGEM</div><div className="tier-line"><span className="tier-tag">{view.tier || 'Tier não informado'}</span><span className="tier-meaning">{tierMeaning(view.tier)}</span></div><h1>{view.name}</h1><div className="profile-verse"><BookOpen size={15}/>{view.verse}</div><p className="profile-description">{view.description || 'Sem descrição cadastrada.'}</p><div className="profile-buttons"><button className="primary-button" onClick={() => startEdit(view)}>Editar ficha</button><button className="danger-ghost" onClick={() => remove(view)}><Trash2 size={16}/> Excluir</button></div><div className="profile-meta"><span><small>UNIVERSO</small><b>{view.verse}</b></span><span><small>CLASSIFICAÇÃO</small><b>{view.tier || 'Em análise'}</b></span></div></div></div>
        <section className="detail-section"><div className="section-heading"><div><div className="kicker">DADOS DE COMBATE</div><h2>Atributos</h2></div><span className="section-count">01 — 04</span></div><div className="attribute-grid"><Attribute icon={<Zap/>} label="Velocidade" value={view.speed}/><Attribute icon={<Swords/>} label="Força de ataque" value={view.attack_potency}/><Attribute icon={<Shield/>} label="Durabilidade" value={view.durability}/><Attribute icon={<Sparkles/>} label="Inteligência" value={view.intelligence}/></div></section>
        <section className="detail-section abilities-section"><div className="section-heading"><div><div className="kicker">ARSENAL</div><h2>Habilidades & poderes</h2></div><span className="section-count">{(view.abilities || []).length.toString().padStart(2,'0')} REGISTRADOS</span></div><div className="ability-list">{(view.abilities || []).length ? view.abilities.map((a,i)=><div className={`ability-item ${openAbility===i?'open':''}`} key={`${a}-${i}`}><div className="ability-toggle"><span>{String(i+1).padStart(2,'0')}</span>{view.ability_gifs?.[a] ? <a className="ability-gif-link" href={view.ability_gifs[a]} target="_blank" rel="noreferrer" title={`Abrir GIF de ${a}`}>{a}<ExternalLink size={13}/></a> : <b>{a}</b>}<button className="ability-expand" aria-label={`Ver explicação de ${a}`} aria-expanded={openAbility===i} onClick={()=>setOpenAbility(openAbility===i?null:i)}><ChevronDown size={15}/></button></div>{openAbility===i && <p className="ability-explanation">{view.ability_descriptions?.[a] || ABILITY_INFO[a] || 'Sem explicação cadastrada. Edite a ficha e acrescente uma descrição para esta habilidade.'}</p>}</div>) : <p className="muted-copy">Nenhuma habilidade cadastrada.</p>}</div></section>
        <div className="profile-footnote"><CircleHelp size={15}/> As classificações são registros da comunidade e podem variar por versão e fonte.</div>
      </section> : <>
        <section className="hero"><div className="hero-grid"/><div className="hero-copy"><div className="eyebrow"><span/> ARQUIVO DE PERSONAGENS FICTÍCIOS</div><h1>Quem vence<br/>o <em>impossível?</em></h1><p>Compare atributos, registre habilidades e organize seus personagens favoritos em um só lugar.</p><div className="hero-actions"><button className="primary-button" onClick={startCreate}><Plus size={17}/> Adicionar personagem</button><span className="hero-note"><span className="live-dot"/> BASE DE DADOS ATIVA</span></div></div><div className="hero-orb"><div className="orb-ring ring-one"/><div className="orb-ring ring-two"/><div className="orb-core"><Crosshair size={45}/></div><span className="orb-label top">POWER / SCALE</span><span className="orb-label bottom">INDEX · 001</span><span className="orb-coordinate">26° 12' / 89° 04'</span></div><div className="hero-index">P·I <span>—</span> 01</div></section>
        <section className="catalog"><div className="catalog-top"><div><div className="kicker">BIBLIOTECA</div><h2>Personagens <span>({characters.length.toString().padStart(2,'0')})</span></h2></div><div className="catalog-mark"><Layers3 size={15}/> DATABASE / A–Z</div></div><div className="catalog-controls"><label className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar personagem, verso ou tier..."/><kbd>/</kbd></label><label className="verse-select"><Filter size={15}/><select value={verseFilter} onChange={e=>setVerseFilter(e.target.value)}>{verses.map(v=><option key={v}>{v}</option>)}</select><ChevronDown size={14}/></label></div>
          {error && <div className="error-banner">{error}<button onClick={()=>setError('')}><X size={15}/></button></div>}
          {loading ? <div className="loading-state"><div className="loader"/> Lendo arquivo...</div> : filtered.length ? <div className="character-grid">{filtered.map((c,i)=><article className="character-card" key={c.id}><button className="card-image" onClick={()=>setView(c)} aria-label={`Ver perfil de ${c.name}`}><img src={c.image_url} alt={c.name} onError={imageFallback}/><span className="card-image-shade"/><span className="card-number">P·{String(i+1).padStart(2,'0')}</span><span className="image-tier">{tierCode(c.tier) ? `${tierCode(c.tier)} · ${tierMeaning(c.tier)}` : c.tier || 'SEM TIER'}</span><span className="view-overlay"><Eye size={17}/> ABRIR FICHA</span></button><div className="card-body"><div className="card-verse"><BookOpen size={13}/>{c.verse}</div><button className="character-name" onClick={()=>setView(c)}>{c.name}<span>↗</span></button><div className="card-rule"/><div className="card-stats"><span><small>VELOCIDADE</small><b>{c.speed || '—'}</b></span><span><small>FORÇA</small><b>{c.attack_potency || '—'}</b></span></div><button className="details-link" onClick={()=>setView(c)}>Ver perfil completo <ArrowRightMark/></button></div></article>)}</div> : <div className="empty-state"><div className="empty-symbol"><Search size={23}/></div><b>Nenhum personagem encontrado</b><span>Ajuste a busca ou cadastre uma nova ficha.</span><button className="text-action" onClick={startCreate}><Plus size={15}/> Cadastrar personagem</button></div>}
          <div className="catalog-foot"><span>EXIBINDO {filtered.length.toString().padStart(2,'0')} DE {characters.length.toString().padStart(2,'0')} REGISTROS</span><span>POWER INDEX <i>●</i> ONLINE</span></div>
        </section><section className="about-strip" id="about"><div className="about-icon"><Gauge size={19}/></div><div><b>Uma base, infinitas interpretações.</b><p>Os atributos servem como referência de estudo e podem ser editados conforme as fontes escolhidas.</p></div><span className="about-code">PWR / SCALE / ARCHIVE</span></section>
      </>}
      <footer className="site-footer"><span>POWER INDEX <i>©</i> 2026</span><span>CATÁLOGO ACADÊMICO DE POWERSCALING</span><span>FEITO PARA FÃS <b>✳</b></span></footer>
    </main>
    {modal && <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&setModal(false)}><section className="edit-modal"><header className="modal-head"><div><div className="kicker">{editing ? 'ATUALIZAR REGISTRO' : 'NOVO REGISTRO'}</div><h2>{editing ? 'Editar personagem' : 'Adicionar personagem'}</h2><p>O nome é o único campo obrigatório; complete o restante se quiser.</p></div><button className="modal-close" onClick={()=>setModal(false)}><X size={18}/></button></header><form onSubmit={submit}><div className="form-grid"><label className="form-field">Nome<input required maxLength="80" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Ex.: Son Goku"/></label><label className="form-field">Anime / verso<input maxLength="100" value={form.verse} onChange={e=>setForm({...form,verse:e.target.value})} placeholder="Opcional"/></label><label className="form-field full">Imagem — URL<input type="url" value={form.image_url} onChange={e=>setForm({...form,image_url:e.target.value})} placeholder="https://... (opcional)"/></label><label className="form-field full">Tier <small>Escolha um tier da escala VSB</small><TierSelect value={form.tier} onChange={tier=>setForm({...form,tier})}/></label><label className="form-field">Velocidade <small>Escolha uma categoria de velocidade</small><SimpleSelect value={form.speed} onChange={speed=>setForm({...form,speed})} options={SPEED_OPTIONS}/></label><label className="form-field">Força de ataque <small>Mesma escala de Tier</small><TierSelect value={form.attack_potency} onChange={attack_potency=>setForm({...form,attack_potency})}/></label><label className="form-field">Durabilidade <small>Mesma escala de Tier</small><TierSelect value={form.durability} onChange={durability=>setForm({...form,durability})}/></label><label className="form-field">Inteligência <small>Escolha uma categoria</small><SimpleSelect value={form.intelligence} onChange={intelligence=>setForm({...form,intelligence})} options={INTELLIGENCE_OPTIONS}/></label><label className="form-field full">Habilidades <small>Opcional · uma por linha: nome | explicação | URL do GIF</small><textarea rows="4" value={abilityText} onChange={e=>setAbilityText(e.target.value)} placeholder={'Kamehameha | Disparo concentrado de ki. | https://...gif\nVoo | Usa ki para voar. | https://...gif'}/></label><label className="form-field full">Descrição<textarea rows="3" maxLength="600" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Opcional"/></label></div>{error && <div className="form-error">{error}</div>}<div className="modal-actions"><button type="button" className="cancel-button" onClick={()=>setModal(false)}>Cancelar</button><button className="primary-button" disabled={saving}>{saving ? 'Salvando...' : <><Check size={16}/>{editing ? 'Salvar alterações' : 'Adicionar ao arquivo'}</>}</button></div></form></section></div>}
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}

function Attribute({ icon, label, value }) { return <article className="attribute-card"><span className="attribute-icon">{icon}</span><small>{label}</small><b>{value || 'Não informado'}</b><span className="attribute-line"/></article>; }
function ArrowRightMark() { return <span className="arrow-mark">↗</span>; }
export default App;
