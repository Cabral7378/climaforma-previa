# ClimaForma

Prévia comercial de um site de instalação, higienização e reinstalação de ar-condicionado split.

[Abrir a prévia no GitHub Pages](https://cabral7378.github.io/climaforma-previa/)

## Desenvolvimento

Com Node.js 24, execute `npm ci` e `npm run dev`. O projeto usa Next.js com exportação estática, React, TypeScript, Tailwind CSS e Framer Motion.

O workflow `Publicar no GitHub Pages` atualiza a prévia a cada push para `main`. Para testar a exportação local com o mesmo caminho do Pages, execute `PAGES_BASE_PATH=/climaforma-previa npm run build` e sirva `out` sob `/climaforma-previa/`.

## WhatsApp

Em [`data/site.ts`](data/site.ts), `whatsappNumber` vazio ativa o seletor de destinatário do WhatsApp. Quando o número estiver definido, preencha o valor com DDI, DDD e número, apenas dígitos. Os botões usam mensagens específicas para cada serviço.

## Direção visual e imagens

A referência inspirou a composição com o split em destaque sobre ondas de fluxo de ar. A marca provisória usa azul elétrico, azul-marinho e tons de gelo, com Bricolage Grotesque nos títulos e DM Sans nos textos.

O gerador integrado de imagens criou as duas peças. Os arquivos menores com sufixo `-640` são usados em telas compactas.

<details>
<summary>Split em fundo transparente · public/images/ar-condicionado.webp</summary>

Use case: product-mockup. Asset type: the hero image of a premium Brazilian split air-conditioning installation website. Create one photorealistic, unbranded, white wall-mounted indoor split air conditioner as an isolated product on a genuinely transparent background. Wide 3:2 canvas, full object and all corners visible, product occupying most of the width with tight but generous edge padding. Three-quarter view from slightly below with the right-end side panel visible. The unit reads as strongly horizontal, with the top trailing very slightly upward toward the right. Slim single-piece matte pearl-white plastic front, crisp realistic seam lines, very discreet cool-blue LED point without numerals, narrow open lower vent with finely resolved horizontal louvers, pale blue-gray shadows along the underside. Cool daylight softboxes, clean technical catalogue lighting, 55mm product photograph, convincing material detail. No lettering, no logo, no grille on the front face, no external shadow, no floor, no wires, no extra objects, no UI, no colored background.

</details>

<details>
<summary>Instalação · public/images/instalacao-split.jpg</summary>

Use case: photorealistic-natural. Asset type: wide editorial photograph for the featured installation service on a premium Brazilian air-conditioning landing page. Wide 3:2 real architectural photograph of an HVAC technician installing a new white wall-mounted split indoor AC unit in a bright contemporary Brazilian apartment. The technician wears a clean midnight-navy work polo without insignia, seen from a candid side-rear three-quarter angle at the right of frame, hands at the mounting edge as he aligns the unit on a smooth mist-blue plaster wall. The split AC is above center-left and completely identifiable. One soft daylight window from the far left, soft slate and frost-blue color grade and realistic skin, 35mm lens, fine wall and fabric details. Keep the lower-left area relatively clean for a separate text overlay and keep the action in the upper and middle portions. Believable professional installation, understated and organized. No visible branding, no text, no watermark, no graphic overlays, no posed smile.

</details>
