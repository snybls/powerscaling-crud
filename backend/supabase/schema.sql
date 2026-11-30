create extension if not exists pgcrypto;

create table if not exists public.characters (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(name) between 1 and 80),
  image_url text not null default '',
  verse text not null default '',
  tier text not null default '',
  speed text not null default '',
  attack_potency text not null default '',
  durability text not null default '',
  intelligence text not null default '',
  abilities text[] not null default '{}',
  ability_descriptions jsonb not null default '{}'::jsonb,
  ability_gifs jsonb not null default '{}'::jsonb,
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.characters add column if not exists ability_descriptions jsonb not null default '{}'::jsonb;
alter table public.characters add column if not exists ability_gifs jsonb not null default '{}'::jsonb;
alter table public.characters alter column image_url drop not null, alter column image_url set default '';
alter table public.characters alter column verse drop not null, alter column verse set default '';
alter table public.characters drop constraint if exists characters_verse_check;
alter table public.characters add constraint characters_verse_check check (verse = '' or char_length(verse) between 1 and 100);
alter table public.characters alter column tier drop not null, alter column tier set default '';
alter table public.characters alter column speed drop not null, alter column speed set default '';
alter table public.characters alter column attack_potency drop not null, alter column attack_potency set default '';
alter table public.characters alter column durability drop not null, alter column durability set default '';
alter table public.characters alter column intelligence drop not null, alter column intelligence set default '';
alter table public.characters alter column description drop not null, alter column description set default '';

alter table public.characters enable row level security;
grant select, insert, update, delete on public.characters to anon, authenticated;
drop policy if exists "public character catalog" on public.characters;
create policy "public character catalog" on public.characters
  for all to anon, authenticated using (true) with check (true);

insert into public.characters
  (name, image_url, verse, tier, speed, attack_potency, durability, intelligence, abilities, ability_descriptions, description)
values
  ('Accelerator', 'https://thicc-uwu.mywaifulist.moe/waifus/accelerator-a-certain-magical-index/WJABm07wKMHoPD1WhWYr3hgQmWyiSkqsY8VGCjzI.jpg?class=thumbnail', 'Toaru Majutsu no Index · Platinum Wings', '5-B', 'Relativística+ · estimativa', 'Planetário com vetores · referência', 'Variável com vetor', 'Gênio analítico', array['Manipulação vetorial', 'Reflexão', 'Asas negras e brancas'], jsonb_build_object('Manipulação vetorial','Controla direção e magnitude de vetores, alterando movimento, impacto e fluxo.','Reflexão','Redireciona vetores que entram no alcance do poder, conforme as condições da obra.','Asas negras e brancas','Manifestações de poder de Accelerator em fases avançadas; os efeitos variam conforme a forma.'), 'A ficha usa a chave Platinum Wings da VS Battles Wiki: 5-B em combate; a página também lista 4-B para destruição ambiental por Galaxy Shaking.'),
  ('Anos Voldigoad', 'https://maohgakuin.com/1st/assets/img/chara/face_anos1.png', 'Maou Gakuin no Futekigousha · light novel, World of Militia', 'Low 1-C', 'Imensurável em combate com Venuzdonoa · VSB', 'Low 1-C no auge · VSB', 'Low 1-C no auge · VSB', 'Gênio tático', array['Magia de destruição', 'Venuzdonoa', 'Ressurreição', 'Magia de origem'], jsonb_build_object('Magia de destruição','Magia ofensiva usada para causar dano ou destruir alvos; o alcance depende da técnica.','Venuzdonoa','Espada descrita como capaz de destruir a razão e as leis que sustentam um alvo ou fenômeno.','Ressurreição','Permite retornar à vida após a morte sob condições e limites da obra.','Magia de origem','Magia ligada à origem de um ser, podendo afetar sua existência.'), 'O perfil da VS Battles Wiki chega a Low 1-C para Anos sem supressão no Mundo de Militia. Outras chaves têm escalas menores.'),
  ('Satoru Gojo', 'https://livedoor.blogimg.jp/ponpokonwes/imgs/d/3/d3e9c70b.jpg', 'Jujutsu Kaisen · mangá, arco Shinjuku', '7-B', 'Supersônica+ · estimativa', '7-B com Hollow Purple · VSB', 'High 7-C a 7-B conforme técnica · VSB', 'Gênio tático', array['Limitless', 'Seis Olhos', 'Vazio Infinito', 'Técnica reversa'], jsonb_build_object('Limitless','Técnica inata que manipula o espaço, incluindo a barreira conhecida como Infinito.','Seis Olhos','Aprimora percepção e controle de energia amaldiçoada para uso eficiente das técnicas.','Vazio Infinito','Expansão de domínio que sobrecarrega o alvo com informação e limita suas ações.','Técnica reversa','Converte energia amaldiçoada em energia positiva para regeneração e outras aplicações.'), 'A classificação 7-B segue a ficha atual da VS Battles Wiki para Gojo com Hollow Purple; versões e técnicas alteram os valores.'),
  ('Rimuru Tempest', 'https://media.thepopverse.com/media/slime-anime-1-frtji1z2jntf3fl4zyzdl3yqwu.jpeg', 'Tensei Shitara Slime Datta Ken · light novel, chaves finais', '1-C', 'Imensurável em chaves finais · VSB', 'At least 1-C nas chaves finais · VSB', 'At least 1-C nas chaves finais · VSB', 'Gênio estratégico', array['Grande Sábio', 'Predador', 'Ultimate Skills', 'Absorção e análise'], jsonb_build_object('Grande Sábio','Habilidade de análise e processamento que auxilia Rimuru com avaliações e orientação.','Predador','Permite absorver alvos e analisar ou adquirir propriedades e habilidades.','Ultimate Skills','Habilidades de alto nível com efeitos próprios, variáveis conforme a skill específica.','Absorção e análise','Examina alvos e propriedades para aprender sobre eles e, às vezes, reproduzir capacidades.'), 'A ficha usa a versão light novel e as chaves finais: o perfil da VS Battles Wiki indica at least 1-C. A versão anime tem escala diferente.'),
  ('Shadow', 'https://www.the-eminence-in-shadow.com/img/cid.jpg', 'The Eminence in Shadow · Cid Kagenou', 'High 6-A', 'Varia com magia · VSB', 'High 6-A com I AM ATOMIC · VSB', 'High 6-A com I AM ATOMIC · VSB', 'Gênio estratégico', array['I Am Atomic', 'Controle de mana', 'Esgrima', 'Ocultação de presença'], jsonb_build_object('I Am Atomic','Técnica de Cid que concentra poder mágico e o libera em um ataque amplo.','Controle de mana','Molda e concentra mana para reforçar o corpo e executar técnicas mágicas.','Esgrima','Combate com espada baseado em técnica, timing e leitura do oponente.','Ocultação de presença','Reduz sinais perceptíveis para se esconder ou se aproximar sem ser notado.'), 'A ficha segue a classificação da VS Battles Wiki: 9-B sem magia, 6-C com magia, High 6-C aplicando magia aos golpes e High 6-A com I AM ATOMIC.')
on conflict (name) do update set ability_descriptions=excluded.ability_descriptions
where public.characters.ability_descriptions = '{}'::jsonb;

update public.characters set tier='5-B', verse='Toaru Majutsu no Index · Platinum Wings', description='A ficha usa a chave Platinum Wings da VS Battles Wiki: 5-B em combate; a página também lista 4-B para destruição ambiental por Galaxy Shaking.' where name='Accelerator' and (tier ilike '%referência%' or tier ilike '%estimativa%' or tier in ('','Em análise'));
update public.characters set tier='Low 1-C', verse='Maou Gakuin no Futekigousha · light novel, World of Militia', description='O perfil da VS Battles Wiki chega a Low 1-C para Anos sem supressão no Mundo de Militia. Outras chaves têm escalas menores.' where name='Anos Voldigoad' and (tier ilike '%referência%' or tier ilike '%estimativa%' or tier in ('','Em análise'));
update public.characters set tier='7-B', verse='Jujutsu Kaisen · mangá, arco Shinjuku', description='A classificação 7-B segue a ficha atual da VS Battles Wiki para Gojo com Hollow Purple; versões e técnicas alteram os valores.' where name='Satoru Gojo' and (tier ilike '%referência%' or tier ilike '%estimativa%' or tier in ('','Em análise'));
update public.characters set tier='1-C', verse='Tensei Shitara Slime Datta Ken · light novel, chaves finais', description='A ficha usa a versão light novel e as chaves finais: o perfil da VS Battles Wiki indica at least 1-C. A versão anime tem escala diferente.' where name='Rimuru Tempest' and (tier ilike '%referência%' or tier ilike '%estimativa%' or tier in ('','Em análise'));
update public.characters set tier='High 6-A', verse='The Eminence in Shadow · Cid Kagenou', description='A ficha segue a classificação da VS Battles Wiki: 9-B sem magia, 6-C com magia, High 6-C aplicando magia aos golpes e High 6-A com I AM ATOMIC.' where name='Shadow' and (tier ilike '%referência%' or tier ilike '%estimativa%' or tier in ('','Em análise'));
update public.characters set tier='2-C', verse='Dragon Ball Super · anime/mangá', description='O perfil da VS Battles Wiki classifica Goku em 2-C nas chaves de Dragon Ball Super, com aumento de poder nas formas divinas e no Instinto Superior.' where lower(name) in ('goku','son goku') and (tier='' or tier='Em análise');
