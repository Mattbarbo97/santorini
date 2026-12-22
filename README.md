# Santorini Sistemas de Informação

Vitrine de softwares da SSI. A página inicial reúne busca, filtros, informações institucionais e contato. As páginas dos produtos são independentes e podem ser compartilhadas diretamente.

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

O formulário monta a mensagem no dispositivo. O visitante confirma o envio no canal escolhido. Não há armazenamento de leads, cobrança ou acesso aos sistemas dos clientes. Sem canais configurados, o formulário ainda permite copiar o texto. O endereço de WhatsApp não é uma credencial. Não coloque tokens, dados de clientes ou chaves de sistemas no site.
