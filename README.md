# Santorini Sistemas de Informação

Site da SSI com sistemas por assinatura, personalização e desenvolvimento sob medida. A página inicial reúne serviços, catálogo com busca e filtros, perguntas frequentes e contato. As páginas dos produtos são independentes e podem ser compartilhadas diretamente.

## Desenvolvimento

Use Node.js LTS e npm. No Windows PowerShell:

```powershell
npm.cmd ci
npm.cmd run dev
```

Para validar o TypeScript e gerar o site em `dist/`, execute `npm.cmd run build`. Confira com `npm.cmd run preview`.

## Catálogo

- Edite as informações, a ordem, a categoria e os recursos dos produtos em `src/products.ts`. A busca ignora diferenças de caixa e acentuação. Os filtros e o formulário usam a mesma lista.
- Cada produto tem uma página em `<slug>/index.html` com título e descrição próprios. Ao adicionar um produto, cadastre também a página em `vite.config.ts`, use o slug em `data-page` e inclua uma ilustração em `public/images/<slug>.webp`.
- Use `planned: true` para sinalizar projetos em desenvolvimento. Os dados de produto são editoriais e não são sincronizados automaticamente com repositórios.
- As imagens dos segmentos e a composição de abertura são ilustrações geradas com IA. Para mostrar uma captura real na página de detalhe, coloque uma imagem pública sem dados pessoais em `public/images/` e defina `screenshot` com o nome do arquivo. Revise funcionalidades e condições comerciais antes de divulgá-las.
- A navegação anterior de CargoFlow e GarageFlow e os parâmetros de formulário `produto=cargo` e `produto=garage` continuam disponíveis.

## Contato e publicação

A Vercel compila com o preset Vite a partir da raiz do repositório. Defina `VITE_WHATSAPP` (55, DDD e número, somente dígitos) e, se desejado, `VITE_EMAIL` nos ambientes de destino antes do build. Para testar localmente, copie `.env.example` para `.env.local`. Reinicie o servidor local ou refaça o deploy após alterar as variáveis. Todas as variáveis VITE_ ficam visíveis no navegador.

Para divulgar cada serviço, use os links `/#assinatura`, `/#personalizacao` e `/#sob-medida`. O endereço `/?produto=garageflow#personalizacao`, por exemplo, já abre o pedido de adaptação do GarageFlow. Projetos sob medida dispensam a escolha de um produto. A opção de personalização só lista sistemas que não estão marcados como em desenvolvimento.

O formulário monta a mensagem no dispositivo. O visitante confirma o envio no canal escolhido. Não há armazenamento de leads, cobrança ou acesso aos sistemas dos clientes. Sem canais configurados, o formulário ainda permite copiar o texto. O endereço de WhatsApp não é uma credencial. Não coloque tokens, dados de clientes ou chaves de sistemas no site.

## Pesquisa e indexação

O build gera o HTML inicial da home e de cada sistema com React, usando os mesmos componentes do navegador. O script `scripts/prerender.mjs` inclui as URLs canônicas, os dados estruturados da empresa, `robots.txt` e `sitemap.xml` no diretório de publicação. O telefone vem de `VITE_WHATSAPP`.

Ao mudar o domínio, ajuste `origin` no script, publique novamente e cadastre a nova propriedade no Search Console. Para conferir a publicação atual, visite `https://santorini-ten.vercel.app/sitemap.xml`. Não use o domínio temporário de uma prévia para cadastrar o sitemap.

## Demonstração Pulso

A página `/demo/` mostra uma academia fictícia. Modalidades, preços e horários ficam em `demo/app.tsx`, com imagens geradas por IA em `public/demo/`. A simulação roda no navegador, sem gravar reservas ou processar pagamentos. O contato comercial usa o WhatsApp da Santorini. A demonstração fica fora do sitemap e usa `noindex`.
