# 🚀 Deploy Rápido - GitHub Pages

## ⚡ Começo Rápido (3 passos)

### 1️⃣ Editar o Username

Abra `package.json` e **mude o username** na linha 6:

```json
"homepage": "https://SEU-USERNAME.github.io/encanta-pet"
```

### 2️⃣ Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. Nome: `encanta-pet`
3. Public → Create repository

### 3️⃣ Deploy

**Opção A - GitHub Actions (Automático)** ⭐ Recomendado

```bash
# Primeiro push
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/SEU-USERNAME/encanta-pet.git
git branch -M main
git push -u origin main

# No GitHub: Settings → Pages → Source: GitHub Actions
```

✅ Pronto! O site vai no ar automaticamente.

**Opção B - Manual (gh-pages)**

```bash
# Primeiro push
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/SEU-USERNAME/encanta-pet.git
git branch -M main
git push -u origin main

# Deploy
npm run deploy

# No GitHub: Settings → Pages → Branch: gh-pages
```

✅ Aguarde 1-2 minutos e acesse: `https://SEU-USERNAME.github.io/encanta-pet`

---

## 📝 Comandos

```bash
npm run dev      # Desenvolvimento local
npm run build    # Build de produção
npm run deploy   # Deploy manual (gh-pages)
```

## 🔄 Para Atualizar

**GitHub Actions:**

```bash
git add .
git commit -m "Atualizações"
git push
```

**gh-pages:**

```bash
git add .
git commit -m "Atualizações"
git push
npm run deploy
```

---

📖 Para instruções completas, veja [DEPLOY.md](DEPLOY.md)
