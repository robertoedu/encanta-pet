# 🚀 Deploy no GitHub Pages

## 📋 Pré-requisitos

1. Ter uma conta no GitHub
2. Ter o Git instalado
3. Ter o projeto pronto para publicar

## 🔧 Configuração Inicial

### 1. Criar Repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Clique em **New repository**
3. Nome do repositório: `encanta-pet`
4. Deixe como **Public**
5. Clique em **Create repository**

### 2. Atualizar o Homepage no package.json

Abra o arquivo `package.json` e **substitua o username** na linha do homepage:

```json
"homepage": "https://SEU-USERNAME.github.io/encanta-pet"
```

**Exemplo**: Se seu username é `robertooliveira`, ficaria:

```json
"homepage": "https://robertooliveira.github.io/encanta-pet"
```

### 3. Inicializar Git (se ainda não fez)

```bash
git init
git add .
git commit -m "Initial commit - Encanta Pet Landing Page"
```

### 4. Conectar com o Repositório Remoto

```bash
git remote add origin https://github.com/SEU-USERNAME/encanta-pet.git
git branch -M main
git push -u origin main
```

**Substitua** `SEU-USERNAME` pelo seu username do GitHub.

## 🚀 Deploy - Método 1: GitHub Actions (Recomendado)

### Vantagens

- ✅ Deploy automático a cada push
- ✅ Mais simples e moderno
- ✅ Não precisa rodar comandos manualmente

### Passos

1. **Ativar GitHub Pages no repositório**:
   - Acesse seu repositório no GitHub
   - Vá em **Settings** → **Pages**
   - Em **Source**, selecione **GitHub Actions**

2. **Fazer push do código**:

```bash
git push origin main
```

3. **Aguardar o deploy**:
   - Acesse a aba **Actions** no seu repositório
   - Acompanhe o processo de build e deploy
   - Quando concluir, seu site estará no ar! 🎉

4. **Acessar o site**:

```
https://SEU-USERNAME.github.io/encanta-pet
```

### Para Atualizar o Site

Sempre que fizer mudanças:

```bash
git add .
git commit -m "Descrição das mudanças"
git push origin main
```

O GitHub Actions vai fazer o deploy automaticamente!

## 🚀 Deploy - Método 2: gh-pages (Manual)

### Vantagens

- ✅ Controle total sobre quando fazer deploy
- ✅ Pode testar localmente antes

### Passos

1. **Build e Deploy**:

```bash
npm run deploy
```

Este comando:

- Faz o build da aplicação
- Cria/atualiza a branch `gh-pages`
- Faz push automático para o GitHub

2. **Configurar GitHub Pages** (primeira vez):
   - Acesse seu repositório no GitHub
   - Vá em **Settings** → **Pages**
   - Em **Source**, selecione **Deploy from a branch**
   - Em **Branch**, selecione **gh-pages** e pasta **/ (root)**
   - Clique em **Save**

3. **Aguardar** 1-2 minutos e acesse:

```
https://SEU-USERNAME.github.io/encanta-pet
```

### Para Atualizar o Site

Sempre que fizer mudanças:

```bash
git add .
git commit -m "Descrição das mudanças"
git push origin main
npm run deploy
```

## 🔄 Comandos Úteis

```bash
# Desenvolvimento local
npm run dev

# Build de produção (local)
npm run build

# Preview do build
npm run preview

# Deploy (método gh-pages)
npm run deploy

# Ver status do Git
git status

# Ver histórico
git log --oneline

# Criar nova branch
git checkout -b nome-da-branch

# Voltar para main
git checkout main
```

## 🐛 Resolução de Problemas

### Erro 404 ao acessar o site

**Solução 1**: Verifique se o `homepage` no `package.json` está correto com seu username.

**Solução 2**: Aguarde alguns minutos após o primeiro deploy.

**Solução 3**: Verifique se o GitHub Pages está ativado nas Settings.

### Imagens não aparecem

**Solução**: Certifique-se que o `base` no `vite.config.js` está correto:

```javascript
base: '/encanta-pet/',
```

### Deploy não atualiza

**Solução 1**: Limpe o cache:

```bash
git rm -rf dist
npm run build
npm run deploy
```

**Solução 2**: Force push (cuidado!):

```bash
git push origin --delete gh-pages
npm run deploy
```

## 📝 Checklist de Deploy

- [ ] Repositório criado no GitHub
- [ ] Username atualizado no `package.json`
- [ ] Código commitado e pushed para main
- [ ] GitHub Pages ativado nas Settings
- [ ] Deploy realizado com sucesso
- [ ] Site acessível no navegador
- [ ] Testar responsividade
- [ ] Testar todos os links
- [ ] Verificar imagens carregando

## 🎯 URLs Importantes

- **Repositório**: `https://github.com/SEU-USERNAME/encanta-pet`
- **Site Publicado**: `https://SEU-USERNAME.github.io/encanta-pet`
- **Actions** (se usar): `https://github.com/SEU-USERNAME/encanta-pet/actions`

## 🌟 Dicas

1. **Domínio Customizado**: Você pode configurar um domínio próprio (ex: `www.encantapet.com.br`) nas configurações do GitHub Pages

2. **HTTPS Automático**: O GitHub Pages fornece HTTPS gratuitamente

3. **Atualizações**: Com o GitHub Actions, cada push na branch `main` atualiza o site automaticamente

4. **Branches de Teste**: Crie branches separadas para testar mudanças antes de mergear na `main`

## 📞 Suporte

Se tiver problemas:

1. Verifique os logs no GitHub Actions (aba Actions)
2. Confira as configurações do GitHub Pages
3. Consulte a [documentação oficial](https://docs.github.com/pages)

---

**🐾 Encanta Pet - Site Publicado e Pronto para o Mundo!**
