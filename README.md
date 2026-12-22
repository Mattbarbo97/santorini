# Santorini Sistemas de Informação (SSI)

Site institucional responsivo, em português, com React, TypeScript e Vite. O foco é apresentar os softwares para venda e gerar contatos comerciais. CargoFlow e GarageFlow possuem páginas próprias, com títulos e descrições para mecanismos de busca. O projeto não tem banco de dados nem requer Firebase.

## Requisitos

Node.js 18 ou superior e npm (recomendado usar a versão LTS instalada), Git para versionamento. O projeto usa Vite 6 e React 18 para manter compatibilidade com ambientes já utilizados para projetos React.

## Teste local (Windows CMD)

A partir da pasta do repositório:

```bat
npm ci
npm run dev
```

Abra o endereço mostrado pelo terminal (normalmente http://localhost:5173). Pressione Ctrl+C para encerrar. Para testar a versão de produção:

```bat
npm run build
npm run preview
```

O build gera a pasta `dist/`. Ela pode ser publicada em uma hospedagem de arquivos estáticos. O projeto usa caminhos relativos, inclusive para as páginas internas; mantenha toda a estrutura gerada. Git push versiona o código, mas não publica automaticamente o site. Configure a hospedagem separadamente.

## Contatos comerciais

Copie `.env.example` para `.env.local` (no CMD: `copy .env.example .env.local`), abra o arquivo e preencha:

- `VITE_WHATSAPP`: número real com código do país (55), DDD e número, apenas dígitos.
- `VITE_EMAIL`: endereço comercial real.

Reinicie o Vite após editar. Para publicar, configure as mesmas variáveis no ambiente de build da hospedagem. Elas são públicas (não coloque segredos). Opcionalmente, o padrão pode ser alterado em `src/config.ts`.

Quando o WhatsApp estiver configurado, os botões de demonstração abrem a conversa com uma mensagem específica. Sem configuração, levam ao formulário com o produto selecionado. O formulário valida os campos, prepara a mensagem localmente e, conforme a configuração, permite abrir WhatsApp/e-mail ou copiar o texto. O usuário confirma o envio no aplicativo externo. Não há envio automático, armazenamento de leads nem garantia de entrega. Não há coleta de dados em servidor por esta implementação.

## Arquivos principais

- `src/main.tsx`: componentes, páginas e formulário.
- `src/style.css`: identidade visual, layouts e acessibilidade.
- `src/products.ts`: informações comerciais dos dois produtos.
- `src/config.ts`: canais de contato.
- `index.html`, `cargoflow/index.html` e `garageflow/index.html`: entradas e SEO inicial.
- `public/images`: arquivos da identidade visual SSI fornecidos pelo proprietário.
- `public/favicon.webp`: favicon baseado no símbolo SSI fornecido.

## Antes de publicar

- Confirmar a grafia dos nomes e a identidade visual fornecida.
- Configurar e verificar WhatsApp/e-mail comercial, incluindo envio real de mensagens.
- Adicionar capturas reais e atuais dos sistemas, em `public/images/`, e preencher `screenshot` em `src/products.ts` com o nome do arquivo. Enquanto não há capturas, as páginas exibem apenas a identidade visual do produto, sem simular interfaces. Revisar funcionalidades, condições de implantação e suporte, cobertura presencial, preços e planos. O site não faz alegações específicas não confirmadas, nem publica valores ou depoimentos fictícios.
- Definir domínio e configurar URLs canônicas, sitemap, imagem de compartilhamento e indexação quando houver endereço definitivo.
- Preparar e disponibilizar política de privacidade compatível com a operação e os canais reais utilizados. Rever tratamento de dados se integrar CRM, analytics ou backend.
- Validar em navegadores e dispositivos reais, inclusive os links de contato finalizados.
- Confirmar a configuração de hospedagem e HTTPS.

## Git

O ZIP é um projeto inicial completo, com arquivos diretamente na raiz. Não contém `.git`, `node_modules`, `dist` nem configurações privadas. Revise e faça backup se o repositório já tiver arquivos com os mesmos nomes. Verifique o diretório e o remoto antes de enviar:

```bat
git status
git remote -v
git add .gitignore .env.example README.md package.json package-lock.json tsconfig.json vite.config.ts index.html src public cargoflow garageflow
git diff --cached --stat
git commit -m "Cria site institucional Santorini"
git push -u origin HEAD
```

Se o remoto/branch tiver um fluxo diferente, respeite o fluxo do repositório. Não use push forçado. Se for necessário publicar um branch diferente, ajuste conforme a estratégia de versionamento da equipe.
