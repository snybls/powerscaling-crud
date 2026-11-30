# Power Index

Catálogo de personagens fictícios para cadastrar, consultar, editar e excluir fichas. O projeto usa React no frontend, uma API Node/Express no backend e Supabase para armazenar os dados.

## Estrutura

- `frontend/`: site em React e Vite. Na Vercel, use esta pasta como **Root Directory** e configure `VITE_API_URL` com a URL publicada da API.
- `backend/`: API e arquivo SQL do banco. Na Vercel, use esta pasta como **Root Directory** e configure `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY` (ou `SUPABASE_ANON_KEY`).
- `backend/supabase/schema.sql`: estrutura, políticas públicas do catálogo e fichas iniciais.

## Banco Supabase

Cole e execute `backend/supabase/schema.sql` no SQL Editor do projeto Supabase. Se a tabela já existe, o script também aplica as alterações para deixar os campos da ficha opcionais, exceto o nome, e atualiza tiers demonstrativos antigos.

O catálogo não exige login. A chave `publishable`/`anon` pode ser usada no backend com as políticas deste schema; nunca coloque uma `service_role` key no frontend ou no repositório.

Para associar um GIF a uma habilidade, edite a ficha e use uma linha no formato `nome | explicação | URL do GIF`. O nome da habilidade vira um link para abrir o GIF em outra aba. Em um banco já existente, rode `backend/supabase/add-ability-gifs.sql`; esse script só acrescenta a coluna dos GIFs e mantém os registros existentes. Para um banco novo, o schema completo já inclui a coluna.

## Rodar localmente

Abra dois terminais:

```powershell
cd backend
npm install
npm run dev
```

```powershell
cd frontend
npm install
npm run dev
```

Para conectar localmente ao Supabase, crie `backend/.env` usando `backend/.env.example` e preencha as variáveis. No frontend, crie `frontend/.env` usando `frontend/.env.example`; `VITE_API_URL` deve apontar para a API local, normalmente `http://localhost:3000`.

## Tiers das fichas de exemplo

As fichas iniciais usam versões específicas dos personagens e classificações de referência da VS Battles Wiki. As categorias podem variar por versão, feitos considerados e revisão da wiki; o tier de qualquer ficha pode ser escolhido ou editado no formulário.

- Accelerator: Platinum Wings — 5-B
- Anos Voldigoad: light novel, sem supressão no Mundo de Militia — Low 1-C
- Satoru Gojo: mangá, com Hollow Purple — 7-B
- Rimuru Tempest: light novel, chaves finais — 1-C
- Shadow (Cid Kagenou): com I AM ATOMIC — High 6-A

Fontes: [sistema de tiers](https://vsbattles.fandom.com/wiki/Tiering_System), [Accelerator](https://vsbattles.fandom.com/wiki/Accelerator), [Anos Voldigoad](https://vsbattles.fandom.com/wiki/Anos_Voldigoad), [Satoru Gojo](https://vsbattles.fandom.com/wiki/Satoru_Gojo), [Rimuru Tempest — light novel](https://vsbattles.fandom.com/wiki/Rimuru_Tempest_(Light_Novel)), [Cid Kagenou](https://vsbattles.fandom.com/wiki/Cid_Kagenou).
