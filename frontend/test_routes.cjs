const http = require('http');
const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const routes = [
  '/',
  '/teacher',
  '/classroom',
  '/library',
  '/lesson/scert-std4-maths-ch1-lines-and-shapes',
  '/lesson/scert-std4-maths-ch5-its-time',
  '/lesson/scert-std4-maths-ch6-decreasing-numbers'
];

async function run() {
  console.log('Testing DRISHTI Routes against preview server on 4173:');
  let passed = true;

  for (const route of routes) {
    await new Promise((resolve) => {
      http.get(`http://127.0.0.1:4173${route}`, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          const ok = res.statusCode === 200 && (body.includes('VAAYANA') || body.includes('വായന'));
          console.log(`- Route ${route.padEnd(40)} => Status: ${res.statusCode} | SPA Match: ${ok}`);
          if (!ok) passed = false;
          resolve();
        });
      }).on('error', (err) => {
        console.error(`- Route ${route} => ERROR: ${err.message}`);
        passed = false;
        resolve();
      });
    });
  }

  console.log('\nAll routes verified successfully:', passed);
  process.exit(passed ? 0 : 1);
}

run();
