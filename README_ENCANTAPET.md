# 🐾 Encanta Pet - Landing Page

Landing page profissional desenvolvida para a **Encanta Pet**, casa de treinamento, creche e hotel para cães.

## 🎨 Características

- **Design Moderno e Acolhedor**: Tons coral/vermelho suave com branco predominante
- **100% Mobile First**: Responsivo em todos os dispositivos
- **Performance Otimizada**: Código limpo e componentizado
- **SEO Otimizado**: Meta tags completas para melhor ranqueamento
- **Acessibilidade**: Estrutura semântica com tags adequadas

## 🚀 Tecnologias

- **React 18** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool ultra-rápida
- **Material UI (MUI)** - Biblioteca de componentes
- **Emotion** - CSS-in-JS para estilização
- **Flexbox** - Layout responsivo (sem Grid ou Tailwind)

## 📦 Dependências

```json
{
  "@mui/material": "^6.x",
  "@mui/icons-material": "^6.x",
  "@emotion/react": "^11.x",
  "@emotion/styled": "^11.x",
  "react": "^18.x",
  "react-dom": "^18.x"
}
```

## 🏗️ Estrutura do Projeto

```
src/
├── components/
│   ├── Navbar.jsx        - Navegação fixa com efeito de scroll
│   ├── Hero.jsx          - Seção hero com CTA
│   ├── About.jsx         - Sobre a empresa
│   ├── Services.jsx      - Cards de serviços
│   ├── Differentials.jsx - Diferenciais da empresa
│   ├── Team.jsx          - Equipe profissional
│   ├── Testimonials.jsx  - Depoimentos com slider
│   ├── CTA.jsx           - Call-to-action final
│   └── Footer.jsx        - Rodapé com informações
├── App.jsx               - Componente principal
├── main.jsx              - Ponto de entrada
├── App.css               - Estilos globais
└── index.css             - Reset CSS
```

## 🎯 Seções da Landing Page

### 1. **Navbar**

- Navegação responsiva com menu hambúrguer em mobile
- Efeito de transparência ao rolar a página
- Links de navegação suave (smooth scroll)
- Botão de contato destacado

### 2. **Hero**

- Headline emocional impactante
- Dois CTAs principais: "Agendar Avaliação" e "WhatsApp"
- Imagem ilustrativa de alta qualidade
- Layout flexível (coluna em mobile, linha em desktop)

### 3. **Sobre**

- História da empresa
- Números de destaque (10+ anos, 2000+ pets)
- Imagem + texto em duas colunas
- Estatísticas visuais

### 4. **Serviços**

- 6 cards principais de serviços
- Ícones do MUI em cada card
- Hover effect suave
- Layout flexível com flexWrap

### 5. **Diferenciais**

- 6 itens destacando vantagens competitivas
- Ícones circulares com fundo colorido
- Cards com hover effect
- Layout responsivo

### 6. **Equipe**

- 4 membros da equipe
- Fotos circulares (Avatar do MUI)
- Informações profissionais
- Cards com shadow e hover

### 7. **Depoimentos**

- Slider manual com navegação
- 4 depoimentos reais
- Indicadores de posição (dots)
- Transição suave entre slides

### 8. **CTA Final**

- Fundo gradiente coral
- Dois botões de ação
- Estatísticas em destaque
- Elementos decorativos

### 9. **Footer**

- 3 colunas de informações
- Links rápidos
- Informações de contato
- Redes sociais
- Botão flutuante de WhatsApp (fixed)

## 🎨 Paleta de Cores

```css
Coral/Vermelho: #ff6b6b
Coral Hover:    #ff5252
Marrom/Terroso: #8B4513
Branco:         #ffffff
Cinza Escuro:   #333333
Cinza Médio:    #666666
Cinza Claro:    #f9f9f9
```

## 📱 Breakpoints (MUI)

```javascript
xs: 0px     // Mobile
sm: 600px   // Tablet pequeno
md: 900px   // Tablet grande
lg: 1200px  // Desktop
xl: 1536px  // Desktop grande
```

## 🚀 Como Executar

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Acesse: `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

### Preview da Build

```bash
npm run preview
```

## ✅ Checklist de Implementação

- [x] React + Vite configurado
- [x] MUI e Emotion instalados
- [x] Componentes criados e componentizados
- [x] Layout 100% Flexbox (sem Grid)
- [x] Mobile First implementado
- [x] Responsividade em todos os breakpoints
- [x] SEO otimizado (meta tags)
- [x] Estrutura semântica (header, main, section, footer)
- [x] Smooth scroll implementado
- [x] Navbar com efeito ao scroll
- [x] Botão fixo de WhatsApp
- [x] Hover effects em todos os elementos interativos
- [x] Sem Tailwind
- [x] Sem CSS Grid
- [x] Sem bibliotecas externas desnecessárias

## 🎯 Funcionalidades

### Navegação

- Scroll suave entre seções
- Menu mobile responsivo (Drawer)
- Navbar transparente → sólida ao rolar

### Interatividade

- Slider de depoimentos com navegação
- Hover effects em cards
- Botões com animações
- Links de ação para WhatsApp

### Performance

- Lazy loading de componentes
- Otimização de imagens
- CSS-in-JS com Emotion
- Build otimizada com Vite

## 📞 Contatos na Landing Page

- **WhatsApp**: Ver links nos botões
- **Email**: contato@encantapet.com.br
- **Telefone**: (11) 9 1234-5678
- **Endereço**: Rua das Flores, 123 - Jardim Encantado, SP

## 🔧 Personalizações Recomendadas

1. **Substituir imagens**: Trocar URLs do Unsplash por imagens reais da empresa
2. **Atualizar contatos**: Modificar número do WhatsApp e informações de contato
3. **Ajustar textos**: Personalizar descrições conforme a realidade da empresa
4. **Adicionar Analytics**: Integrar Google Analytics ou similar
5. **Configurar domínio**: Apontar para o domínio real da empresa

## 📝 Notas Importantes

- **Sem Tailwind**: Todo o CSS é feito via `sx` prop do MUI
- **Sem Grid**: Layout 100% baseado em Flexbox
- **Mobile First**: Todos os breakpoints começam de mobile para desktop
- **Componentização**: Cada seção é um componente isolado e reutilizável
- **Acessibilidade**: Alt texts em imagens e estrutura semântica

## 🌟 Próximos Passos Sugeridos

1. Integrar formulário de contato com backend
2. Adicionar galeria de fotos dos pets
3. Implementar sistema de agendamento online
4. Adicionar blog/artigos sobre cuidados com pets
5. Integrar com redes sociais (feed do Instagram)
6. Adicionar página de FAQ
7. Implementar chat online

## 📄 Licença

Projeto desenvolvido para a Encanta Pet.

---

**Desenvolvido com ❤️ usando React + MUI + Vite**

🐾 Encanta Pet - Cuidado e Amor para seu Melhor Amigo
