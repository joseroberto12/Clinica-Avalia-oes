#!/usr/bin/env node

/**
 * VALIDADOR DE CONFIGURAÇÃO DO PROJETO
 * 
 * Este script valida se tudo está configurado corretamente
 * antes de iniciar o servidor.
 * 
 * Uso: node validate-setup.js
 */

const fs = require('fs');
const path = require('path');

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║  🔍 VALIDADOR DE CONFIGURAÇÃO DO PROJETO              ║');
console.log('║  Google Reviews Landing Page                          ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

let errorsFound = 0;
let warningsFound = 0;

// ====================================================
// FUNÇÃO: Verificar Arquivo
// ====================================================

function checkFile(filePath, description) {
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${description}`);
    return true;
  } else {
    console.log(`❌ ${description} - NÃO ENCONTRADO`);
    errorsFound++;
    return false;
  }
}

// ====================================================
// FUNÇÃO: Verificar Conteúdo
// ====================================================

function checkContent(filePath, searchString, description) {
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  ${description} - Arquivo não encontrado`);
    warningsFound++;
    return false;
  }

  const content = fs.readFileSync(filePath, 'utf8');
  if (content.includes(searchString)) {
    console.log(`✅ ${description}`);
    return true;
  } else {
    console.log(`⚠️  ${description} - Não encontrado`);
    warningsFound++;
    return false;
  }
}

// ====================================================
// 1. VERIFICAR ESTRUTURA DE ARQUIVOS
// ====================================================

console.log('\n📁 1. ESTRUTURA DE ARQUIVOS:');
console.log('─'.repeat(50));

const files = [
  ['package.json', 'package.json encontrado'],
  ['app.js', 'app.js (arquivo principal)'],
  ['.env', '.env (variáveis de ambiente)'],
  ['models/Review.js', 'models/Review.js (schema)'],
  ['services/googleService.js', 'services/googleService.js (serviço)'],
  ['jobs/updateReviews.js', 'jobs/updateReviews.js (CRON)'],
  ['routes/reviewRoutes.js', 'routes/reviewRoutes.js (rotas)'],
  ['public/index.html', 'public/index.html (landing page)'],
];

files.forEach(([file, desc]) => {
  checkFile(file, desc);
});

// ====================================================
// 2. VERIFICAR DEPENDÊNCIAS
// ====================================================

console.log('\n📦 2. DEPENDÊNCIAS (package.json):');
console.log('─'.repeat(50));

const dependencies = [
  ['express', 'Express'],
  ['mongoose', 'Mongoose'],
  ['axios', 'Axios'],
  ['dotenv', 'dotenv'],
  ['node-cron', 'node-cron'],
];

const packagePath = 'package.json';
if (fs.existsSync(packagePath)) {
  const packageContent = fs.readFileSync(packagePath, 'utf8');
  dependencies.forEach(([dep, name]) => {
    if (packageContent.includes(`"${dep}"`)) {
      console.log(`✅ ${name}`);
    } else {
      console.log(`❌ ${name} - NÃO ENCONTRADO`);
      errorsFound++;
    }
  });
} else {
  console.log('❌ package.json não encontrado!');
  errorsFound++;
}

// ====================================================
// 3. VERIFICAR VARIÁVEIS DE AMBIENTE
// ====================================================

console.log('\n⚙️  3. VARIÁVEIS DE AMBIENTE (.env):');
console.log('─'.repeat(50));

const envPath = '.env';
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  
  if (envContent.includes('MONGO_URI=') && !envContent.includes('MONGO_URI=mongodb://')) {
    console.log('⚠️  MONGO_URI definida mas não configurada (teste!)');
    warningsFound++;
  } else if (envContent.includes('MONGO_URI=')) {
    console.log('✅ MONGO_URI configurada');
  } else {
    console.log('❌ MONGO_URI não encontrada');
    errorsFound++;
  }

  if (envContent.includes('GOOGLE_API_KEY=SEU_API_KEY_AQUI')) {
    console.log('⚠️  GOOGLE_API_KEY não configurada (copie seu valor real)');
    warningsFound++;
  } else if (envContent.includes('GOOGLE_API_KEY=')) {
    console.log('✅ GOOGLE_API_KEY configurada');
  } else {
    console.log('❌ GOOGLE_API_KEY não encontrada');
    errorsFound++;
  }

  if (envContent.includes('GOOGLE_PLACE_ID=SEU_PLACE_ID_AQUI')) {
    console.log('⚠️  GOOGLE_PLACE_ID não configurada (copie seu valor real)');
    warningsFound++;
  } else if (envContent.includes('GOOGLE_PLACE_ID=')) {
    console.log('✅ GOOGLE_PLACE_ID configurada');
  } else {
    console.log('❌ GOOGLE_PLACE_ID não encontrada');
    errorsFound++;
  }

  if (envContent.includes('PORT=')) {
    console.log('✅ PORT configurada');
  } else {
    console.log('⚠️  PORT não configurada (usando padrão 3000)');
  }
} else {
  console.log('❌ .env não encontrado - Execute: copy .env.example .env');
  errorsFound++;
}

// ====================================================
// 4. VERIFICAR CÓDIGO
// ====================================================

console.log('\n🔧 4. CÓDIGO IMPLEMENTADO:');
console.log('─'.repeat(50));

checkContent('app.js', 'mongoose.connect', 'Conexão MongoDB no app.js');
checkContent('app.js', 'express()', 'Express inicializado');
checkContent('app.js', 'startUpdateJob', 'CRON job iniciado');
checkContent('routes/reviewRoutes.js', 'router.get', 'Rotas GET configuradas');
checkContent('jobs/updateReviews.js', 'cron.schedule', 'CRON agendado');
checkContent('services/googleService.js', 'axios.get', 'Integração Google API');
checkContent('models/Review.js', 'mongoose.Schema', 'Schema MongoDB');
checkContent('public/index.html', 'fetch', 'Fetch no frontend');

// ====================================================
// 5. VERIFICAR DOCUMENTAÇÃO
// ====================================================

console.log('\n📚 5. DOCUMENTAÇÃO:');
console.log('─'.repeat(50));

const docs = [
  ['README.md', 'README.md (documentação completa)'],
  ['QUICKSTART.md', 'QUICKSTART.md (início rápido)'],
  ['CONFIGURACAO.md', 'CONFIGURACAO.md (configuração)'],
  ['ARQUITETURA.md', 'ARQUITETURA.md (arquitetura)'],
  ['TESTES.md', 'TESTES.md (testes e exemplos)'],
];

docs.forEach(([file, desc]) => {
  checkFile(file, desc);
});

// ====================================================
// 6. VERIFICAR GIT
// ====================================================

console.log('\n🔒 6. SEGURANÇA (Git):');
console.log('─'.repeat(50));

checkFile('.gitignore', '.gitignore (evitar versionamento de .env)');
checkContent('.gitignore', '.env', '.env no .gitignore');

// ====================================================
// RESUMO FINAL
// ====================================================

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║  📊 RESUMO DA VALIDAÇÃO                               ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

const totalIssues = errorsFound + warningsFound;

if (errorsFound === 0 && warningsFound === 0) {
  console.log('✅ TUDO PERFEITO! O projeto está pronto para rodar!\n');
  console.log('Próximos passos:');
  console.log('  1. npm install');
  console.log('  2. npm run dev (ou npm start)\n');
  process.exit(0);
} else {
  if (errorsFound > 0) {
    console.log(`❌ ${errorsFound} erro(s) encontrado(s)`);
  }
  if (warningsFound > 0) {
    console.log(`⚠️  ${warningsFound} aviso(s) encontrado(s)`);
  }

  console.log('\n📋 AÇÕES NECESSÁRIAS:');

  if (errorsFound > 0) {
    console.log('\n❌ ERROS (correção obrigatória):');
    if (!fs.existsSync('.env')) {
      console.log('  • Crie .env: copy .env.example .env');
    }
    if (!fs.existsSync('models/Review.js')) {
      console.log('  • Verifique se todos os arquivos existem');
    }
  }

  if (warningsFound > 0) {
    console.log('\n⚠️  AVISOS (configure antes de rodar):');
    const envPath = '.env';
    if (fs.existsSync(envPath)) {
      const envContent = fs.readFileSync(envPath, 'utf8');
      if (envContent.includes('SEU_API_KEY_AQUI')) {
        console.log('  • GOOGLE_API_KEY: obtenha em https://console.cloud.google.com');
      }
      if (envContent.includes('SEU_PLACE_ID_AQUI')) {
        console.log('  • GOOGLE_PLACE_ID: encontre no Google Maps');
      }
      if (!envContent.includes('mongodb://') && !envContent.includes('mongodb+srv://')) {
        console.log('  • MONGO_URI: configure sua conexão MongoDB');
      }
    }
  }

  console.log('\n📖 MAIS INFORMAÇÕES:');
  console.log('  • Documentação: README.md');
  console.log('  • Quick Start: QUICKSTART.md');
  console.log('  • Configuração: CONFIGURACAO.md\n');

  process.exit(errorsFound > 0 ? 1 : 0);
}
