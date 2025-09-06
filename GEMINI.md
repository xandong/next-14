# Gemini Assistant Project Guide (`GEMINI.md`)

<!--
Bem-vindo! Este arquivo ajuda o assistente Gemini a entender melhor o seu projeto.
Quanto mais contexto você fornecer aqui, mais precisas e úteis serão as sugestões.
-->

## 1. Visão Geral do Projeto

**Descrição do Projeto:**
Este é um template para aplicações Next.js 14. O projeto está configurado com TypeScript, Tailwind CSS e utiliza Supabase para autenticação de usuários. A busca de dados principal é feita a partir de um backend Strapi. Inclui Jest para testes, Storybook para desenvolvimento de componentes e Plop para geração de código.

## 2. Tecnologias (Tech Stack)

**Tecnologias:**
- **Frontend:** Next.js 14, React 18, TypeScript
- **Estilo:** Tailwind CSS, Radix UI, lucide-react
- **Componentes:** Storybook, shadcn/ui (implícito pelo uso de `components.json`)
- **Testes:** Jest, React Testing Library
- **Autenticação:** Supabase (usando `@supabase/ssr`)
- **Comunicação API:** Axios, com separação entre cliente (`client.ts`) e servidor (`server.ts`)
- **Fonte de Dados:** Strapi CMS
- **Linting/Formatting:** ESLint, Prettier
- **Gerenciador de Pacotes:** npm

## 3. Estrutura do Projeto

**Diretórios Principais:**
- `src/app`: Rotas da aplicação (App Router), com layouts para `(app)` e `(auth)`.
- `src/components`: Componentes React reutilizáveis, incluindo componentes de UI (`_ui`).
- `src/services`: Lógica de comunicação com APIs. Contém `strapi/client.ts` para o client-side e `strapi/server.ts` para o server-side.
- `src/lib`: Funções utilitárias, como `cn` do `clsx` e `tailwind-merge`.
- `src/utils`: Configuração de clientes, como os do Supabase.
- `generators/`: Templates do Plop para geração de novos componentes.
- `openapi/`: Especificações OpenAPI para geração de tipos.

## 4. Comandos Importantes

**Comandos Comuns:**
- **Iniciar servidor dev:** `npm run dev`
- **Build do projeto:** `npm run build`
- **Rodar testes:** `npm test`
- **Rodar lint:** `npm run lint`
- **Gerar tipos da API:** `npm run generate:types`
- **Gerar novo componente:** `npm run generate`
- **Iniciar Storybook:** `npm run storybook`

## 5. Convenções de Código e Guia de Estilo

**Guia de Estilo:**
- O código é formatado com Prettier e verificado com ESLint. Siga as configurações existentes.
- **REGRA CRÍTICA: Após qualquer modificação de código, execute `npm run lint`. Continue a iterar e corrigir o código até que o comando não reporte mais nenhum erro.**
- Utilize a separação de lógica cliente/servidor para chamadas de API, usando `services/strapi/client.ts` em componentes `'use client'` e `services/strapi/server.ts` em Server Components.
- Para novos componentes, utilize o comando `npm run generate` para manter a consistência.

## 6. Objetivos Atuais / Roadmap

**Foco Atual:**
- Implementar a integração inicial entre o frontend Next.js e o backend Strapi.
- Foco em buscar e exibir dados de "single types" e "collection types" do Strapi nas páginas da aplicação.
- Validar o fluxo de autenticação com Supabase para proteger rotas e requisições.
