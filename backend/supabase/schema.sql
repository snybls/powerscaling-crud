create extension if not exists pgcrypto;

create table if not exists public.characters (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(name) between 1 and 80),
  image_url text not null,
  verse text not null check (char_length(verse) between 1 and 100),
  tier text not null default 'Em análise',
  speed text not null,
  attack_potency text not null,
  durability text not null,
  intelligence text not null,
  abilities text[] not null default '{}',
  ability_descriptions jsonb not null default '{}'::jsonb,
  description text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.characters add column if not exists ability_descriptions jsonb not null default '{}'::jsonb;

alter table public.characters enable row level security;
grant select, insert, update, delete on public.characters to anon, authenticated;
drop policy if exists "public character catalog" on public.characters;
create policy "public character catalog" on public.characters
  for all to anon, authenticated using (true) with check (true);

insert into public.characters
  (name, image_url, verse, tier, speed, attack_potency, durability, intelligence, abilities, ability_descriptions, description)
values
  ('Accelerator', 'https://thicc-uwu.mywaifulist.moe/waifus/accelerator-a-certain-magical-index/WJABm07wKMHoPD1WhWYr3hgQmWyiSkqsY8VGCjzI.jpg?class=thumbnail', 'Toaru Majutsu no Index · light novel', 'Tier 5-A · referência', 'Relativística+ · estimativa', 'Continental · estimativa', 'Variável com vetor', 'Gênio analítico', array['Manipulação vetorial', 'Reflexão', 'Asas negras e brancas'], jsonb_build_object('Manipulação vetorial','Controla direção e magnitude de vetores, alterando movimento, impacto e fluxo.','Reflexão','Redireciona vetores que entram no alcance do poder, conforme as condições da obra.','Asas negras e brancas','Manifestações de poder de Accelerator em fases avançadas; os efeitos variam conforme a forma.'), 'O Level 5 conhecido como Accelerator usa o controle vetorial para refletir e redirecionar fenômenos. Ficha demonstrativa; revise a versão e as fontes da escala.'),
  ('Anos Voldigoad', 'https://maohgakuin.com/1st/assets/img/chara/face_anos1.png', 'Maou Gakuin no Futekigousha · anime', 'Tier 2-A · referência', 'Massivamente FTL+ · estimativa', 'Universal+ · estimativa', 'Universal+ · estimativa', 'Gênio tático', array['Magia de destruição', 'Venuzdonoa', 'Ressurreição', 'Magia de origem'], jsonb_build_object('Magia de destruição','Magia ofensiva usada para causar dano ou destruir alvos; o alcance depende da técnica.','Venuzdonoa','Espada descrita como capaz de destruir a razão e as leis que sustentam um alvo ou fenômeno.','Ressurreição','Permite retornar à vida após a morte sob condições e limites da obra.','Magia de origem','Magia ligada à origem de um ser, podendo afetar sua existência.'), 'O Rei Demônio da Tirania retorna à própria era e enfrenta as contradições de um mundo que mudou. Valores são uma referência editável para a atividade.'),
  ('Satoru Gojo', 'https://livedoor.blogimg.jp/ponpokonwes/imgs/d/3/d3e9c70b.jpg', 'Jujutsu Kaisen · mangá', 'Tier 9-A · referência', 'Supersônica+ · estimativa', 'Cidade · estimativa', 'Cidade · estimativa', 'Gênio tático', array['Limitless', 'Seis Olhos', 'Vazio Infinito', 'Técnica reversa'], jsonb_build_object('Limitless','Técnica inata que manipula o espaço, incluindo a barreira conhecida como Infinito.','Seis Olhos','Aprimora percepção e controle de energia amaldiçoada para uso eficiente das técnicas.','Vazio Infinito','Expansão de domínio que sobrecarrega o alvo com informação e limita suas ações.','Técnica reversa','Converte energia amaldiçoada em energia positiva para regeneração e outras aplicações.'), 'O feiticeiro mais forte da era moderna combina os Seis Olhos com o Limitless. Compare sempre a versão e os feitos usados na classificação.'),
  ('Rimuru Tempest', 'https://media.thepopverse.com/media/slime-anime-1-frtji1z2jntf3fl4zyzdl3yqwu.jpeg', 'Tensei Shitara Slime Datta Ken · anime', 'Tier 2-A · referência', 'Massivamente FTL+ · estimativa', 'Universal+ · estimativa', 'Universal+ · estimativa', 'Gênio estratégico', array['Grande Sábio', 'Predador', 'Ultimate Skills', 'Absorção e análise'], jsonb_build_object('Grande Sábio','Habilidade de análise e processamento que auxilia Rimuru com avaliações e orientação.','Predador','Permite absorver alvos e analisar ou adquirir propriedades e habilidades.','Ultimate Skills','Habilidades de alto nível com efeitos próprios, variáveis conforme a skill específica.','Absorção e análise','Examina alvos e propriedades para aprender sobre eles e, às vezes, reproduzir capacidades.'), 'Reencarnado como slime, Rimuru acumula habilidades e lidera a Federação Jura Tempest. Esta ficha é demonstrativa e pode ser ajustada por temporada ou versão.'),
  ('Shadow', 'https://www.the-eminence-in-shadow.com/img/cid.jpg', 'The Eminence in Shadow · anime', 'Tier 9-A · referência', 'Supersônica+ · estimativa', 'Cidade · estimativa', 'Cidade · estimativa', 'Gênio estratégico', array['I Am Atomic', 'Controle de mana', 'Esgrima', 'Ocultação de presença'], jsonb_build_object('I Am Atomic','Técnica de Cid que concentra poder mágico e o libera em um ataque amplo.','Controle de mana','Molda e concentra mana para reforçar o corpo e executar técnicas mágicas.','Esgrima','Combate com espada baseado em técnica, timing e leitura do oponente.','Ocultação de presença','Reduz sinais perceptíveis para se esconder ou se aproximar sem ser notado.'), 'Cid Kagenou interpreta o papel de mastermind nas sombras e transforma sua fantasia em realidade. A escala inicial é apenas uma referência de demonstração.')
on conflict (name) do update set ability_descriptions=excluded.ability_descriptions
where public.characters.ability_descriptions = '{}'::jsonb;
