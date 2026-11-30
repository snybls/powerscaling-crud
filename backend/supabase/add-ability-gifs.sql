-- Adiciona os links de GIF por habilidade sem alterar nem remover personagens.
alter table public.characters
  add column if not exists ability_gifs jsonb not null default '{}'::jsonb;
