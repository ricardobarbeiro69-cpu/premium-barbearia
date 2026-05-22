# Guia de Identidade Visual — Premium Barbearia

## 🎨 Paleta de Cores

### Cores Primárias

| Cor | Hex | RGB | Uso |
|-----|-----|-----|-----|
| Azul Marinho | `#054D9F` | 5, 77, 159 | Botões, destaques |
| Ciano | `#5EB8B6` | 94, 184, 182 | Acentos, hover |
| Dourado | `#FFD700` | 255, 215, 0 | CTAs, gradientes |
| Branco | `#F5F5F5` | 245, 245, 245 | Texto principal |

### Cores de Fundo

| Cor | Hex | RGB | Uso |
|-----|-----|-----|-----|
| Azul Muito Escuro | `#0A1428` | 10, 20, 40 | Fundo principal |
| Azul Escuro | `#0D1F3C` | 13, 31, 60 | Cards, popover |
| Cinza Claro | `#EAEBE5` | 234, 235, 229 | Alternativa clara |

## 📐 Tipografia

### Fontes

**Títulos**: Playfair Display (serif)
- Elegância e sofisticação
- Usado em h1, h2, h3
- Peso: 700 (bold)

**Corpo**: Sistema de fontes padrão
- -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto
- Legibilidade e modernidade
- Peso: 400 (regular), 600 (semibold)

### Tamanhos

| Elemento | Tamanho | Peso |
|----------|---------|------|
| H1 | 48px (mobile: 36px) | 700 |
| H2 | 36px (mobile: 28px) | 700 |
| H3 | 24px (mobile: 20px) | 700 |
| Body | 16px | 400 |
| Small | 14px | 400 |
| Tiny | 12px | 400 |

## 🎯 Componentes

### Botões

#### Botão Gold (Principal)
```css
background: linear-gradient(135deg, #FFE55C, #FFD700);
color: #0A1428;
font-weight: 700;
letter-spacing: 0.06em;
text-transform: uppercase;
box-shadow: 0 4px 20px rgba(255, 215, 0, 0.3);
```

**Hover**: Gradiente mais claro, sombra maior
**Ativo**: Sem transform

#### Botão Cyan (Secundário)
```css
background: linear-gradient(135deg, #5EB8B6, #4A9B99);
color: #0A1428;
font-weight: 700;
letter-spacing: 0.06em;
box-shadow: 0 4px 20px rgba(94, 184, 182, 0.3);
```

### Cards

```css
background: #0D1F3C;
border: 1px solid #1F3A52;
border-radius: 0.75rem;
transition: all 0.3s ease;
```

**Hover**: 
- Border color muda para cyan com opacidade
- Sombra aumenta
- Transform: translateY(-2px)

### Dividers

#### Gold Divider
```css
width: 60px;
height: 3px;
background: linear-gradient(90deg, transparent, #FFD700, transparent);
margin: 0 auto;
```

#### Cyan Divider
```css
width: 60px;
height: 3px;
background: linear-gradient(90deg, transparent, #5EB8B6, transparent);
margin: 0 auto;
```

### Badges

#### Cyan Badge
```css
background: rgba(94, 184, 182, 0.2);
color: #5EB8B6;
border: 1px solid rgba(94, 184, 182, 0.4);
```

#### Gold Badge
```css
background: rgba(255, 215, 0, 0.2);
color: #FFD700;
border: 1px solid rgba(255, 215, 0, 0.4);
```

## 🖼️ Logos

### Logo Principal
- **Arquivo**: `logo-main.png`
- **Tamanho**: 40px height (navbar)
- **Uso**: Navbar, header

### Logo Quadrado
- **Arquivo**: `logo-square.png`
- **Tamanho**: 48px (favicon, social)
- **Uso**: Favicon, redes sociais

### Variações
- Logo com fundo transparente
- Logo com fundo escuro
- Logo com fundo claro

## 🎬 Animações

### Fade Up
```css
@keyframes fadeUp {
  from { 
    opacity: 0; 
    transform: translateY(24px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}
animation: fadeUp 0.6s ease forwards;
```

**Delays**: 0s, 0.15s, 0.3s, 0.45s, 0.6s

### Pulse Glow
```css
@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.7);
  }
  50% {
    box-shadow: 0 0 0 10px rgba(255, 215, 0, 0);
  }
}
animation: pulse-glow 2s infinite;
```

## 📱 Responsividade

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Padding
- **Mobile**: 16px (1rem)
- **Tablet**: 24px (1.5rem)
- **Desktop**: 32px (2rem)

### Container Max-Width
- **Desktop**: 1280px

## 🌐 Gradientes

### Gradiente Navy to Cyan
```css
background: linear-gradient(135deg, #0A1428 0%, #054D9F 50%, #5EB8B6 100%);
```

### Gradiente Cyan to Gold
```css
background: linear-gradient(135deg, #5EB8B6 0%, #FFD700 100%);
```

## 🎨 Efeitos Visuais

### Glass Morphism
```css
background: rgba(13, 31, 60, 0.7);
backdrop-filter: blur(10px);
border: 1px solid rgba(94, 184, 182, 0.2);
```

### Text Shadow
```css
/* Gold */
text-shadow: 0 2px 10px rgba(255, 215, 0, 0.3);

/* Cyan */
text-shadow: 0 2px 10px rgba(94, 184, 182, 0.3);
```

### Hover Lift
```css
transition: all 0.3s ease;
```

**Hover**:
- transform: translateY(-4px)
- box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3)

## 📐 Espaçamento

### Escala de Espaçamento
- 4px (0.25rem)
- 8px (0.5rem)
- 12px (0.75rem)
- 16px (1rem)
- 20px (1.25rem)
- 24px (1.5rem)
- 32px (2rem)
- 40px (2.5rem)
- 48px (3rem)

## 🔤 Textos Especiais

### Gradient Text (Cyan)
```css
background: linear-gradient(135deg, #5EB8B6, #4A9B99);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

### Gradient Text (Gold)
```css
background: linear-gradient(135deg, #FFE55C, #FFD700);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

## 🎯 Uso Recomendado

### Azul Marinho (#054D9F)
- Botões secundários
- Destaques em seções
- Ícones importantes

### Ciano (#5EB8B6)
- Hover states
- Acentos em cards
- Links e destaques

### Dourado (#FFD700)
- Botões principais (CTAs)
- Títulos importantes
- Dividers

### Branco (#F5F5F5)
- Texto principal
- Contraste com fundo escuro

## 🚫 O que Evitar

- Não misturar muitas cores
- Não usar cores sem contraste
- Não remover o gradiente dos botões
- Não alterar tamanho do logo drasticamente
- Não usar fontes diferentes das especificadas

## 📝 Exemplos de Uso

### Hero Section
- Fundo: Gradiente navy to cyan
- Título: Playfair Display com gradient gold
- CTA: Botão gold com pulse-glow

### Card
- Fundo: #0D1F3C
- Border: #1F3A52
- Hover: Border cyan com sombra

### Formulário
- Input: Fundo #0D1F3C, border #1F3A52
- Focus: Border cyan, sombra cyan
- Label: Branco, semibold

---

**Desenvolvido para Premium Barbearia**
**Versão**: 1.0
**Data**: 2026-05-07
