// Script para configurar seu username do GitHub
// Execute: node setup-github.js SEU-USERNAME
/* eslint-env node */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const username = process.argv[2];

if (!username) {
  console.error('❌ Por favor, forneça seu username do GitHub!');
  console.log('\n📝 Uso correto:');
  console.log('   node setup-github.js SEU-USERNAME');
  console.log('\n📖 Exemplo:');
  console.log('   node setup-github.js robertooliveira\n');
  process.exit(1);
}

console.log(`\n🔧 Configurando GitHub Pages para: ${username}\n`);

try {
  // Atualizar package.json
  const packagePath = join(__dirname, 'package.json');
  const packageJson = JSON.parse(readFileSync(packagePath, 'utf8'));
  packageJson.homepage = `https://${username}.github.io/encanta-pet`;
  writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');
  console.log('✅ package.json atualizado');

  // Criar lembrete de próximos passos
  console.log('\n📋 Próximos passos:\n');
  console.log('1. Criar repositório no GitHub:');
  console.log(`   https://github.com/new\n`);
  console.log('2. Nome do repositório: encanta-pet\n');
  console.log('3. Executar comandos:\n');
  console.log('   git init');
  console.log('   git add .');
  console.log('   git commit -m "Initial commit - Encanta Pet"');
  console.log(`   git remote add origin https://github.com/${username}/encanta-pet.git`);
  console.log('   git branch -M main');
  console.log('   git push -u origin main\n');
  console.log('4a. GitHub Actions (Recomendado):');
  console.log('    - No GitHub: Settings → Pages → Source: GitHub Actions\n');
  console.log('4b. OU Deploy Manual:');
  console.log('    - npm run deploy');
  console.log('    - No GitHub: Settings → Pages → Branch: gh-pages\n');
  console.log('✅ Site estará disponível em:');
  console.log(`   https://${username}.github.io/encanta-pet\n`);

} catch (error) {
  console.error('❌ Erro:', error.message);
  process.exit(1);
}
