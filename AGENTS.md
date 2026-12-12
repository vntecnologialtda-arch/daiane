# Diretrizes do projeto

## Objetivo

Criar uma página profissional de links para Daiane, com foco em apresentar seu trabalho como cabeleireira e facilitar o contato e o agendamento. A experiência deve funcionar primeiro em celulares e continuar bem cuidada em telas maiores.

## Identidade visual

- Use a última referência em HTML. O retrato ocupa toda a largura do cabeçalho em 4:5, com o logo no canto superior direito e o nome à esquerda na base, junto ao selo azul. A transição para o fundo preto é gradual.
- A página é o site responsivo em si. Nunca desenhe uma moldura de celular, notch ou aparelho ao redor da interface.
- Preserve a identidade fornecida pelo salão: use o logo preto e dourado e a fotografia da profissional. Combine-os com grafite, preto e reflexos neutros de vidro.
- Destaque o agendamento em um card 16:10 com botão dourado de WhatsApp. Abaixo, Instagram e Localização ficam lado a lado em cards iguais. Use as fotos WebP correspondentes e o Liquid Glass neutro e discreto nas bordas, sem verde.
- Use o logo oficial em `public/images/studio-daiane-cardoso-logo.png`; não o redesenhe nem o substitua por uma marca provisória.
- Use Alex Brush 400 apenas no nome da Daiane. No restante da página, use Barlow com peso 300 na profissão, 500 nos títulos dos cards, 300 ou 400 nos textos menores e 600 na ação principal.
- Centralize a página em até 460px. Use o SVG oficial `public/images/panelnix-klavika.svg` no crédito de desenvolvimento abaixo dos direitos reservados.
- Reutilize `ProfileSkeleton` na abertura e no carregamento da rota. Na abertura, exiba-o durante 1,1 s e faça a transição suave, sem bloquear os links. Respeite a preferência de movimento reduzido e acompanhe o carregamento real de cada imagem.
- Não crie mockup de aparelho nem uma faixa branca separada para os links. Evite efeitos decorativos que prejudiquem contraste, leitura ou velocidade.
- Use textos em português do Brasil e mantenha os rótulos de navegação objetivos.

## Estrutura e componentes

- Use Next.js com App Router, TypeScript e componentes React pequenos, reutilizáveis e tipados.
- Mantenha a composição da rota em `src/app`, os componentes compartilhados em `src/components` e os dados editáveis do perfil em `src/data`.
- Reutilize `LinkButton` para ações de contato e redes sociais; centralize rótulos e destinos em `src/data/profile.ts`.
- Mantenha componentes como Server Components. Adicione código cliente somente quando uma interação real exigir estado no navegador.
- Evite dependências extras quando HTML, CSS e SVG simples resolverem a necessidade.

## Qualidade e acessibilidade

- Use HTML semântico, foco visível, contraste legível, textos alternativos úteis e rótulos acessíveis para ícones.
- Faça alvos de toque confortáveis e respeite `prefers-reduced-motion` para animações.
- Otimize as fotografias do perfil e dos cards com `next/image`; carregue prioritariamente somente o retrato principal e ajuste os cortes para valorizar os elementos relevantes.
- Não publique links sem destino real. Enquanto os endereços não forem fornecidos, mantenha as ações desativadas e deixe os campos centralizados no arquivo de perfil.
- Preserve esta identidade e os componentes existentes ao evoluir a página; ajuste tokens e componentes compartilhados em vez de duplicar estilos.

## Comandos

- `npm run dev`: iniciar o servidor local.
- `npm run build`: gerar a versão de produção.
- `npm run lint`: analisar o código com ESLint.

## Compartilhamento e publicação

- Configure `SITE_URL` com o endereço público antes de gerar a versão de produção. Na Vercel, o projeto também aceita `VERCEL_PROJECT_PRODUCTION_URL`. Sem esses valores, a prévia usa localhost.
- Centralize os metadados em `src/data/site.ts`. Use o retrato e a marca oficiais em `/og-daiane-cardoso.png` (1200 × 630). Preserve a descrição, o endereço canônico, o sitemap e o acesso dos buscadores.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
