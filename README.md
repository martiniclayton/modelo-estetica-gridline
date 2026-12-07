# Modelo Estética — Gridline

Modelo genérico de apresentação para clínicas de estética, construído sobre o
design system do template **Swiss Design Agency Portfolio ("Gridline")** do
VibeFather — International Typographic Style, grid de 12 colunas, paleta de
três cores (branco `#FFFFFF`, tinta `#111111`, vermelho sinal `#E62314`) e
tipografia Inter Tight / Inter / IBM Plex Mono.

- Origem do design: https://vibefather.ai/templates/swiss-design-agency-portfolio
- Demo original: https://demo.vibefather.ai/bfcad493-8fc9-4708-9ded-3598305f864a/index.html
- Licença do template: **CC BY-NC 4.0** (uso não comercial; uso comercial
  precisa da licença VibeFather Pro). Crédito "Template by VibeFather" mantido
  no rodapé, conforme o template.
- Arquivo único e autocontido: `index.html` (0,67 MB). Fontes via Google Fonts;
  todo o resto (CSS, JS, fotos) está embutido no arquivo.

## Estrutura (mapeamento template → estética)

| Seção Gridline | Seção estética | Reuso |
|---|---|---|
| Header | Header "Clínica Estética" | Mesmo header suíço; nav Tratamentos, Como funciona, Resultados, Depoimentos, FAQ, Contato + "Agendar avaliação" |
| Hero (00) | Hero | Mesmo tratamento de headline gigante; stats 08 tratamentos, 13 anos, 04 etapas, 02 áreas (exemplo) |
| Featured (01) | Tratamento em destaque | Arte geométrica SVG do template (variante b); Harmonização Facial |
| Selected work (02) | Tratamentos (01–08) | Linhas numeradas do índice; clique abre o detalhe com a mesma transição morph (número + título) |
| Case study | Detalhe do tratamento | Hero com numeral vermelho, meta, intro, (A) Sobre, (B) Protocolo, depoimento, CTA, próximo tratamento |
| Studio (03) | Como funciona | Mesmo padrão de declaração + 3 colunas numeradas (Avaliação, Plano, Sessões) |
| Figuras com clip reveal | Antes e depois (04) | Pares Antes/Depois com o componente figure do template |
| Principles band | Sobre a clínica (05) | Banda vermelha com 3 princípios |
| Quote | Depoimentos (06) | 3 citações com barra vermelha, marcadas como exemplo |
| Listas numeradas | FAQ (07) | 5 perguntas em linhas numeradas (acordeão no mesmo padrão) |
| Contact (08) | Agendamento + rodapé | Bloco de contato em tinta; CTA para WhatsApp placeholder |

## Regras respeitadas

- Marca genérica **"Clínica Estética"**, endereço/telefone/Instagram
  placeholders. Nenhum preço inventado: em todo lugar onde haveria valor está
  escrito **"Valores na avaliação"**.
- Nenhum depoimento, credencial ou resultado inventado: depoimentos marcados
  como exemplo ("a confirmar com a clínica"); fotos de antes/depois marcadas
  como ilustrativas, para substituir por fotos reais autorizadas.
- Sem botão verde de WhatsApp: o CTA usa o estilo suíço do template (link
  grande sublinhado / botão tinta, hover vermelho sinal).
- Nenhum componente movido, nenhuma cor, fonte ou elemento visual fora do
  design do template. Fotos: 2 fotos reais do Unsplash (tratamento facial e
  close de rosto), otimizadas (máx. 1200 px, JPEG q82) e embutidas em base64.
  O "Antes" usa a mesma foto com filtro suave — simulação visual, conforme a
  nota na página.

## Abrir

Abrir `index.html` no navegador. Tecla **G** (ou o botão "Grid" no header)
mostra/oculta o grid de 12 colunas. Clicar numa linha de tratamento abre o
detalhe com a transição morph; "← Voltar aos tratamentos" (ou "← Índice" no
header) volta ao índice.
