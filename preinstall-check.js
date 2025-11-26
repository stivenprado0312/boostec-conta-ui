#!/usr/bin/env node

/**
 * Script de verificación pre-instalación
 * Verifica que el entorno esté listo antes de npm install
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function checkNodeVersion() {
  try {
    const nodeVersion = process.version;
    const major = parseInt(nodeVersion.split('.')[0].substring(1));
    
    log(`\n🔍 Verificando Node.js...`, 'cyan');
    log(`   Versión actual: ${nodeVersion}`, 'blue');
    
    if (major < 18) {
      log(`   ❌ Se requiere Node.js >= 18.17.0`, 'red');
      log(`   👉 Instala desde: https://nodejs.org/`, 'yellow');
      return false;
    }
    
    log(`   ✅ Versión de Node.js correcta`, 'green');
    return true;
  } catch (error) {
    log(`   ❌ Error verificando Node.js: ${error.message}`, 'red');
    return false;
  }
}

function checkNpmVersion() {
  try {
    const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
    const major = parseInt(npmVersion.split('.')[0]);
    
    log(`\n🔍 Verificando npm...`, 'cyan');
    log(`   Versión actual: ${npmVersion}`, 'blue');
    
    if (major < 9) {
      log(`   ⚠️  Se recomienda npm >= 9.0.0`, 'yellow');
      log(`   👉 Actualiza con: npm install -g npm@latest`, 'yellow');
    } else {
      log(`   ✅ Versión de npm correcta`, 'green');
    }
    
    return true;
  } catch (error) {
    log(`   ❌ Error verificando npm: ${error.message}`, 'red');
    return false;
  }
}

function checkDiskSpace() {
  try {
    log(`\n🔍 Verificando espacio en disco...`, 'cyan');
    
    if (process.platform === 'win32') {
      // Windows
      const output = execSync('wmic logicaldisk get size,freespace,caption', { encoding: 'utf8' });
      log(`   ℹ️  Verifica manualmente que tengas al menos 500MB libres`, 'yellow');
    } else {
      // Unix-like
      const output = execSync('df -h .', { encoding: 'utf8' });
      const lines = output.trim().split('\n');
      if (lines.length > 1) {
        const parts = lines[1].split(/\s+/);
        const available = parts[3];
        log(`   Espacio disponible: ${available}`, 'blue');
      }
    }
    
    log(`   ✅ Verificación de espacio completada`, 'green');
    return true;
  } catch (error) {
    log(`   ⚠️  No se pudo verificar espacio: ${error.message}`, 'yellow');
    return true; // No es crítico
  }
}

function checkProjectFiles() {
  log(`\n🔍 Verificando archivos del proyecto...`, 'cyan');
  
  const requiredFiles = [
    'package.json',
    'tsconfig.json',
    'next.config.mjs',
    'tailwind.config.ts',
    'src/app/layout.tsx',
    'src/app/page.tsx',
  ];
  
  let allExist = true;
  
  for (const file of requiredFiles) {
    const filePath = path.join(process.cwd(), file);
    if (fs.existsSync(filePath)) {
      log(`   ✅ ${file}`, 'green');
    } else {
      log(`   ❌ Falta: ${file}`, 'red');
      allExist = false;
    }
  }
  
  return allExist;
}

function checkNetworkConnection() {
  try {
    log(`\n🔍 Verificando conexión a internet...`, 'cyan');
    
    // Intenta hacer ping a npm registry
    execSync('npm ping', { encoding: 'utf8', timeout: 5000 });
    
    log(`   ✅ Conexión al registro de npm exitosa`, 'green');
    return true;
  } catch (error) {
    log(`   ⚠️  No se pudo conectar al registro de npm`, 'yellow');
    log(`   Verifica tu conexión a internet`, 'yellow');
    return true; // No es crítico, puede estar en caché
  }
}

function displaySummary(checks) {
  log(`\n${'='.repeat(50)}`, 'cyan');
  log(`📊 RESUMEN DE VERIFICACIÓN`, 'cyan');
  log(`${'='.repeat(50)}`, 'cyan');
  
  const passed = checks.filter(c => c.passed).length;
  const total = checks.length;
  
  checks.forEach(check => {
    const icon = check.passed ? '✅' : '❌';
    const color = check.passed ? 'green' : 'red';
    log(`${icon} ${check.name}`, color);
  });
  
  log(`\n${passed}/${total} verificaciones pasaron`, passed === total ? 'green' : 'yellow');
  
  return passed === total;
}

// Ejecutar todas las verificaciones
async function main() {
  log(`\n${'='.repeat(50)}`, 'blue');
  log(`🚀 BOOSTEC CONTA UI - Verificación Pre-instalación`, 'blue');
  log(`${'='.repeat(50)}`, 'blue');
  
  const checks = [
    { name: 'Node.js version', passed: checkNodeVersion() },
    { name: 'npm version', passed: checkNpmVersion() },
    { name: 'Disk space', passed: checkDiskSpace() },
    { name: 'Project files', passed: checkProjectFiles() },
    { name: 'Network connection', passed: checkNetworkConnection() },
  ];
  
  const allPassed = displaySummary(checks);
  
  if (allPassed) {
    log(`\n✨ Todo listo para instalar dependencias`, 'green');
    log(`\n👉 Ejecuta: npm install\n`, 'cyan');
    process.exit(0);
  } else {
    log(`\n⚠️  Hay problemas que deben resolverse antes de continuar`, 'yellow');
    log(`   Revisa los errores arriba y corrígelos\n`, 'yellow');
    process.exit(1);
  }
}

// Ejecutar
main().catch(error => {
  log(`\n❌ Error durante la verificación: ${error.message}`, 'red');
  process.exit(1);
});
