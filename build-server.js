#!/usr/bin/env node

/**
 * Script de build para o servidor Express
 * Compila o arquivo server/index.ts usando esbuild
 */

import * as esbuild from 'esbuild';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function buildServer() {
  try {
    console.log('🔨 Compilando servidor...');
    
    const result = await esbuild.build({
      entryPoints: [path.join(__dirname, 'server', 'index.ts')],
      outdir: path.join(__dirname, 'dist'),
      platform: 'node',
      format: 'esm',
      bundle: true,
      external: [
        'express',
        'http',
        'path',
        'url',
        'fs',
        'stream',
        'util',
        'events',
        'net',
        'tls',
        'crypto',
        'zlib',
        'querystring',
        'buffer',
        'os',
        'assert',
        'module',
      ],
      target: 'node22',
      logLevel: 'info',
      minify: true,
      sourcemap: false,
    });

    console.log('✅ Servidor compilado com sucesso!');
    console.log(`📦 Arquivo gerado: dist/index.js`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao compilar servidor:');
    console.error(error);
    process.exit(1);
  }
}

buildServer();
