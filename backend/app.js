import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';

const app = express();
// O catálogo é público e sem login; libera chamadas do frontend hospedado e do localhost.
app.use(cors());
app.use(express.json({ limit: '40kb' }));

const key = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;
const supabase = process.env.SUPABASE_URL && key ? createClient(process.env.SUPABASE_URL, key) : null;
const table = 'characters';
const demo = [
  { id:'demo-accelerator', name:'Accelerator', image_url:'https://thicc-uwu.mywaifulist.moe/waifus/accelerator-a-certain-magical-index/WJABm07wKMHoPD1WhWYr3hgQmWyiSkqsY8VGCjzI.jpg?class=thumbnail', verse:'Toaru Majutsu no Index · light novel', tier:'Tier 5-A · referência', speed:'Relativística+ · estimativa', attack_potency:'Continental · estimativa', durability:'Variável com vetor', intelligence:'Gênio analítico', abilities:['Manipulação vetorial','Reflexão','Asas negras e brancas'], description:'O Level 5 conhecido como Accelerator usa o controle vetorial para refletir e redirecionar fenômenos. Ficha demonstrativa; revise a versão e as fontes da escala.' },
  { id:'demo-anos', name:'Anos Voldigoad', image_url:'https://maohgakuin.com/1st/assets/img/chara/face_anos1.png', verse:'Maou Gakuin no Futekigousha · anime', tier:'Tier 2-A · referência', speed:'Massivamente FTL+ · estimativa', attack_potency:'Universal+ · estimativa', durability:'Universal+ · estimativa', intelligence:'Gênio tático', abilities:['Magia de destruição','Venuzdonoa','Ressurreição','Magia de origem'], description:'O Rei Demônio da Tirania retorna à própria era e enfrenta as contradições de um mundo que mudou. Valores são uma referência editável para a atividade.' },
  { id:'demo-gojo', name:'Satoru Gojo', image_url:'https://livedoor.blogimg.jp/ponpokonwes/imgs/d/3/d3e9c70b.jpg', verse:'Jujutsu Kaisen · mangá', tier:'Tier 9-A · referência', speed:'Supersônica+ · estimativa', attack_potency:'Cidade · estimativa', durability:'Cidade · estimativa', intelligence:'Gênio tático', abilities:['Limitless','Seis Olhos','Vazio Infinito','Técnica reversa'], description:'O feiticeiro mais forte da era moderna combina os Seis Olhos com o Limitless. Compare sempre a versão e os feitos usados na classificação.' },
  { id:'demo-rimuru', name:'Rimuru Tempest', image_url:'https://media.thepopverse.com/media/slime-anime-1-frtji1z2jntf3fl4zyzdl3yqwu.jpeg', verse:'Tensei Shitara Slime Datta Ken · anime', tier:'Tier 2-A · referência', speed:'Massivamente FTL+ · estimativa', attack_potency:'Universal+ · estimativa', durability:'Universal+ · estimativa', intelligence:'Gênio estratégico', abilities:['Grande Sábio','Predador','Ultimate Skills','Absorção e análise'], description:'Reencarnado como slime, Rimuru acumula habilidades e lidera a Federação Jura Tempest. Esta ficha é demonstrativa e pode ser ajustada por temporada ou versão.' },
  { id:'demo-shadow', name:'Shadow', image_url:'https://www.the-eminence-in-shadow.com/img/cid.jpg', verse:'The Eminence in Shadow · anime', tier:'Tier 9-A · referência', speed:'Supersônica+ · estimativa', attack_potency:'Cidade · estimativa', durability:'Cidade · estimativa', intelligence:'Gênio estratégico', abilities:['I Am Atomic','Controle de mana','Esgrima','Ocultação de presença'], description:'Cid Kagenou interpreta o papel de mastermind nas sombras e transforma sua fantasia em realidade. A escala inicial é apenas uma referência de demonstração.' }
];
const fields = ['name','image_url','verse','tier','speed','attack_potency','durability','intelligence','abilities','ability_descriptions','description'];
function clean(body={}) { const out={abilities:[],ability_descriptions:{}}; for (const f of fields) if (body[f] !== undefined) out[f] = f === 'abilities' ? (Array.isArray(body[f]) ? body[f].map(String).map(x=>x.trim()).filter(Boolean) : []) : f === 'ability_descriptions' ? (body[f] && typeof body[f] === 'object' && !Array.isArray(body[f]) ? body[f] : {}) : typeof body[f] === 'string' ? body[f].trim() : body[f]; return out; }
function validate(c) {
  const required = ['name','image_url','verse','tier','speed','attack_potency','durability','intelligence','description'];
  if (required.some(f => typeof c[f] !== 'string' || !c[f])) return 'Preencha todos os campos obrigatórios.';
  if (c.name.length > 80 || c.verse.length > 100 || c.description.length > 600 || c.abilities.length > 30) return 'Revise os limites de tamanho dos campos.';
  try { const u = new URL(c.image_url); if (!['https:','http:'].includes(u.protocol)) throw new Error(); } catch { return 'Informe uma URL válida para a imagem.'; }
  if (c.abilities.some(a => a.length > 100)) return 'Cada habilidade deve ter até 100 caracteres.';
  if (!c.abilities.length || c.abilities.some(a => typeof c.ability_descriptions[a] !== 'string' || !c.ability_descriptions[a].trim())) return 'Adicione uma explicação para cada habilidade.';
  if (Object.values(c.ability_descriptions).some(d => d.length > 600)) return 'Cada explicação deve ter até 600 caracteres.';
  return '';
}
async function all() { if (!supabase) return [...demo]; const { data, error } = await supabase.from(table).select('*').order('name'); if (error) throw error; return data; }
app.get('/api/health', (_req,res)=>res.json({ok:true,storage:supabase?'supabase':'demo-memory'}));
app.get('/api/characters', async (_req,res)=>{ try { res.json(await all()); } catch(e) { res.status(500).json({error:e.message}); } });
app.get('/api/characters/:id', async (req,res)=>{ try { if (!supabase) { const c=demo.find(x=>x.id===req.params.id); return c?res.json(c):res.status(404).json({error:'Personagem não encontrado.'}); } const {data,error}=await supabase.from(table).select('*').eq('id',req.params.id).maybeSingle(); if(error) throw error; if(!data) return res.status(404).json({error:'Personagem não encontrado.'}); res.json(data); } catch(e) { res.status(500).json({error:e.message}); } });
app.post('/api/characters', async (req,res)=>{ const c=clean(req.body); const problem=validate(c); if(problem) return res.status(400).json({error:problem}); try { if(supabase) { const {data,error}=await supabase.from(table).insert(c).select().single(); if(error) throw error; return res.status(201).json(data); } const created={id:`local-${Date.now()}`, ...c}; demo.push(created); res.status(201).json(created); } catch(e) { res.status(500).json({error:e.code==='23505'?'Já existe um personagem com esse nome.':e.message}); } });
app.put('/api/characters/:id', async (req,res)=>{ const c=clean(req.body); const problem=validate(c); if(problem) return res.status(400).json({error:problem}); try { if(supabase) { const {data,error}=await supabase.from(table).update({...c,updated_at:new Date().toISOString()}).eq('id',req.params.id).select().maybeSingle(); if(error) throw error; if(!data) return res.status(404).json({error:'Personagem não encontrado.'}); return res.json(data); } const i=demo.findIndex(x=>x.id===req.params.id); if(i<0) return res.status(404).json({error:'Personagem não encontrado.'}); demo[i]={...demo[i],...c}; res.json(demo[i]); } catch(e) { res.status(500).json({error:e.code==='23505'?'Já existe um personagem com esse nome.':e.message}); } });
app.delete('/api/characters/:id', async (req,res)=>{ try { if(supabase) { const {data,error}=await supabase.from(table).delete().eq('id',req.params.id).select('id').maybeSingle(); if(error) throw error; if(!data) return res.status(404).json({error:'Personagem não encontrado.'}); return res.status(204).end(); } const before=demo.length; const next=demo.filter(x=>x.id!==req.params.id); if(next.length===before) return res.status(404).json({error:'Personagem não encontrado.'}); demo.splice(0,demo.length,...next); res.status(204).end(); } catch(e) { res.status(500).json({error:e.message}); } });
app.use((err,_req,res,_next)=>{ console.error(err); res.status(500).json({error:'Erro interno da API.'}); });
export default app;
