#!/usr/bin/env node
const fs = require('fs').promises;
const path = require('path');

async function findInstallers(dir) {
  const results = [];
  async function walk(d) {
    let entries;
    try { entries = await fs.readdir(d, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) await walk(full);
      else if (/\.exe$|\.msi$/i.test(e.name)) {
        try {
          const stat = await fs.stat(full);
          results.push({ path: full, mtime: stat.mtimeMs });
        } catch {}
      }
    }
  }
  await walk(dir);
  return results;
}

async function main(){
  const repoRoot = path.resolve(__dirname, '..');
  const bundleDir = path.join(repoRoot, 'src-tauri', 'target', 'release', 'bundle');
  console.log('Searching for installers in', bundleDir);
  const installers = await findInstallers(bundleDir);
  if (!installers.length) {
    console.error('Aucun installateur trouvé dans', bundleDir);
    process.exit(1);
  }
  installers.sort((a,b)=> b.mtime - a.mtime);
  const latest = installers[0];
  const desktop = process.env.USERPROFILE ? path.join(process.env.USERPROFILE, 'Desktop') : path.join(require('os').homedir(), 'Desktop');
  const destName = path.basename(latest.path);
  const dest = path.join(desktop, destName);
  try {
    await fs.copyFile(latest.path, dest);
    console.log('Installateur copié sur le Bureau :', dest);
  } catch (err) {
    console.error('Erreur lors de la copie :', err.message);
    process.exit(1);
  }
}

main();
