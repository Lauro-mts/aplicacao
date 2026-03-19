# Lexa Webinar — Apresentação Next.js

Apresentação interativa com ferramenta de desenho integrada.

## Estrutura do projeto

```
src/
  app/
    page.tsx          ← Página principal (engine da apresentação)
    layout.tsx        ← Root layout + fonte Outfit
    globals.css       ← Reset global + variáveis CSS
  components/
    slides/
      AllSlides.tsx   ← Todos os 15 slides (edite aqui o conteúdo)
    ui/
      SlideComponents.tsx  ← Componentes reutilizáveis (Tag, Card, etc.)
      DrawingCanvas.tsx    ← Ferramenta de desenho
      TopBar.tsx           ← Barra de navegação
      ThumbPanel.tsx       ← Painel de miniaturas
      tokens.ts            ← Cores e tipos
```

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse: http://localhost:3000

## Como editar os slides

Abra `src/components/slides/AllSlides.tsx`.

Cada slide é uma função React independente:

```tsx
export function Slide01() {
  return (
    <Slide variant="dark">
      <SlidePad center>
        <Tag variant="white">Meu label</Tag>
        <CoverTitle>Meu título aqui</CoverTitle>
      </SlidePad>
    </Slide>
  )
}
```

Para adicionar um slide novo:
1. Crie uma nova função `SlideXX` no arquivo
2. Adicione ao array `ALL_SLIDES` no final do arquivo

## Variantes de slide

| Prop | Fundo |
|------|-------|
| `variant="dark"` | Roxo escuro `#2D2A6E` |
| `variant="light"` | Cinza claro `#FAFAFA` |
| `variant="white"` | Branco |

## Atalhos de teclado

| Tecla | Ação |
|-------|------|
| `→` / `↓` / `Espaço` | Próximo slide |
| `←` / `↑` | Slide anterior |
| `D` | Abrir/fechar desenho |
| `F` | Tela cheia |
| `Esc` | Fechar desenho |

## Deploy no Vercel

```bash
npx vercel
```

Ou conecte o repositório no dashboard: vercel.com
