# Power Index

Catálogo acadêmico de powerscaling com CRUD de personagens. Frontend React/Vite, API Express e armazenamento Supabase.

## Pastas

- `frontend/`: interface para pesquisar, cadastrar, consultar, editar e excluir personagens.
- `backend/`: API REST e integração com Supabase.
- `backend/supabase/schema.sql`: cria/atualiza a tabela `characters`, inclui explicações por habilidade e insere cinco fichas de demonstração.

As escalas de exemplo são ilustrativas e editáveis; tiers e atributos podem variar conforme versão, fonte e interpretação.

## Configurar o Supabase

1. No painel Supabase, abra **SQL Editor → New query**.
2. Cole o conteúdo atualizado de `backend/supabase/schema.sql` e clique em **Run**. Se `characters` já existir, o script acrescenta a coluna de explicações; não remove fichas nem a tabela antiga `intervals`.
3. Em `backend/`, copie `.env.example` para `.env` e adicione sua URL e chave Publishable.

```env
PORT=3000
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_PUBLISHABLE_KEY=sua-chave-publishable
```

## Rodar localmente

Instale Node.js 20 ou superior. Em dois terminais:

```powershell
# terminal 1
cd backend
npm install
npm run dev
```

```powershell
# terminal 2
cd frontend
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite, normalmente `http://localhost:5173`. Sem as variáveis Supabase, a API usa cinco registros de demonstração em memória; com Supabase configurado, os dados são persistidos no banco.

## Publicar para avaliação

Envie a pasta raiz `powerscaling-crud` para um repositório GitHub. Não envie `backend/.env`; ela está coberta pelo `.gitignore`.

Na Vercel, importe o mesmo repositório em dois projetos. Defina `Root Directory` como `backend` em um e cadastre `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` e `FRONTEND_URL`. No outro, defina `Root Directory` como `frontend` e cadastre `VITE_API_URL` com a URL pública da API. Após o primeiro deploy do frontend, atualize `FRONTEND_URL` no projeto backend e faça redeploy.

O SQL permite CRUD público sem login para facilitar a demonstração acadêmica. Use somente dados públicos de demonstração; qualquer pessoa pode alterar as fichas. Consulte `LINKS-PARA-COLAR.txt` para os links a preencher depois do deploy.
