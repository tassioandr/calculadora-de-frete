# Calculadora de Frete

Projeto pronto para deploy no GitHub + Vercel.

## O que inclui
- React + TypeScript (Vite)
- Exportação de resumo em PDF (jspdf + html2canvas)
- Logo simples SVG
- Rodapé com `powered by tassioandr`

## Como publicar no GitHub
1. Crie um repositório no GitHub chamado `calculadora-de-frete`.
2. Clone o repositório localmente e copie todos os arquivos deste projeto para a pasta clonada.
3. Faça `git add .`, `git commit -m "Initial commit"` e `git push origin main`.

## Deploy na Vercel
1. Acesse https://vercel.com e faça login com sua conta.
2. Clique em "Add New Project" e conecte o repositório `calculadora-de-frete`.
3. Vercel detecta automaticamente Vite + React. Clique em **Deploy**.
4. Aguarde o deploy e abra o link fornecido pela Vercel.
5. No celular, abra o link e escolha "Adicionar à tela inicial" para instalar como app.

## Notas
- Se desejar testar localmente:
  ```bash
  npm install
  npm run dev
  ```
- As dependências relevantes estão em `package.json`. Vercel instalará automaticamente durante o deploy.
