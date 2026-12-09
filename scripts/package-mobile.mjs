import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

const distDir = path.join(repoRoot, 'dist');
const tmpDir = path.join(repoRoot, '.standalone-tmp');
const releasesDir = path.join(repoRoot, 'releases');
const storePath = path.join(repoRoot, 'src', 'store', 'useProgressStore.ts');
const iconPath = path.join(repoRoot, 'public', 'icon.svg');

const isWindows = process.platform === 'win32';
const npmBin = isWindows ? 'npm.cmd' : 'npm';
const npxBin = isWindows ? 'npx.cmd' : 'npx';

function runStep(label, command, args) {
  console.log(`\n==> ${label}`);
  execFileSync(command, args, {
    cwd: repoRoot,
    stdio: 'inherit',
    shell: isWindows && (command.endsWith('.cmd') || command.endsWith('.bat')),
  });
}

function assertLocalStorageGuarded() {
  const source = fs.readFileSync(storePath, 'utf8');
  const hasGuardedGet = /try\s*\{[\s\S]*?localStorage\.getItem\([\s\S]*?\}\s*catch/.test(source);
  const hasGuardedSet = /try\s*\{[\s\S]*?localStorage\.setItem\([\s\S]*?\}\s*catch/.test(source);

  if (!hasGuardedGet || !hasGuardedSet) {
    throw new Error(
      'Safety check failed: localStorage.getItem and localStorage.setItem in src/store/useProgressStore.ts must be wrapped in try/catch for file:// and content:// mobile viewers.'
    );
  }
  console.log('✓ Verified localStorage access in src/store/useProgressStore.ts is try/catch guarded.');
}

function escapeInlineScript(jsCode) {
  // Prevent any literal `</script` sequence inside bundled JS from closing the HTML <script> tag.
  return jsCode.replace(/<\/script/gi, '<\\/script');
}

function escapeInlineStyle(cssCode) {
  // Prevent any literal `</style` sequence inside CSS from closing the HTML <style> tag.
  return cssCode.replace(/<\/style/gi, '<\\/style');
}

function buildStandaloneHtml({ jsCode, cssCode, iconSvg }) {
  const iconBase64 = Buffer.from(iconSvg, 'utf8').toString('base64');
  const iconDataUri = `data:image/svg+xml;base64,${iconBase64}`;
  const safeCss = escapeInlineStyle(cssCode);
  const safeJs = escapeInlineScript(jsCode);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, viewport-fit=cover"
    />
    <meta name="theme-color" content="#0E7490" />
    <meta
      name="description"
      content="HydroQuest — an independent, unofficial, offline-first micro-learning companion for Surface Hydrology."
    />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="HydroQuest" />
    <link rel="icon" type="image/svg+xml" href="${iconDataUri}" />
    <link rel="apple-touch-icon" href="${iconDataUri}" />
    <title>HydroQuest — Surface Hydrology (Offline Standalone)</title>
    <script>
      (function () {
        try {
          if (typeof localStorage !== 'undefined') {
            var raw = localStorage.getItem('hydrology_pwa_v1');
            if (raw) {
              var parsed = JSON.parse(raw);
              if (parsed && parsed.darkMode === true) {
                document.documentElement.classList.add('dark');
              }
            }
          }
        } catch (e) {}
      })();
    </script>
    <style>
${safeCss}
    </style>
  </head>
  <body class="bg-[#F7F5EE] text-[#1E293B] dark:bg-slate-950 dark:text-slate-100 antialiased selection:bg-teal-200 selection:text-slate-900">
    <div id="root"></div>
    <script>
${safeJs}
    </script>
  </body>
</html>
`;
}

function buildHowToGuide() {
  return `====================================================================
  HydroQuest — Surface Hydrology study companion
  HOW TO OPEN & TEST ON YOUR PHONE
====================================================================

This release gives you TWO easy ways to run HydroQuest on your phone:

--------------------------------------------------------------------
OPTION 1: Instant Offline Single File (HydroQuest-Standalone.html)
--------------------------------------------------------------------
No internet, no server, and no install needed — everything (React app,
all 6 modules / 24 micro-lessons, 20 SVG hydrology diagrams, glossary,
and styling) is bundled inside a single self-contained HTML file.

  ON ANDROID:
  1. Transfer & unzip HydroQuest-mobile-bundle.zip (or copy
     HydroQuest-Standalone.html directly to your phone's Downloads).
  2. Tap HydroQuest-Standalone.html and choose "Chrome" or "Firefox"
     (avoid limited built-in file-manager previewers if prompted).
  3. Bookmark the page for fast one-tap return.

  ON iOS (iPhone / iPad):
  - Apple's built-in Files Quick Look preview disables JavaScript for
    local .html files.
  - To run locally on iOS: open HydroQuest-Standalone.html in an HTML
    viewer app (such as Koder, RunHTML, or LocalWeb).
  - Recommended for iOS: use Option 2 below (~10 seconds) to get a
    native-feeling full-screen Home Screen app with full offline mode!

--------------------------------------------------------------------
OPTION 2: Full Installable HTTPS PWA (HydroQuest-PWA-dist.zip / pwa-site/)
--------------------------------------------------------------------
Best for daily mobile study, full offline service-worker caching, and
iOS / Android "Add to Home Screen":

  1. On desktop or phone, open https://app.netlify.com/drop
     (or upload to GitHub Pages / Vercel / any static web host).
  2. Drag and drop HydroQuest-PWA-dist.zip (or the pwa-site/ folder
     inside HydroQuest-mobile-bundle.zip).
  3. Open your generated HTTPS link on your phone:
     - iOS Safari   : Tap Share -> "Add to Home Screen"
     - Android Chrome: Tap Menu (⋮) -> "Install app" / "Add to Home screen"
  4. Once opened once, HydroQuest caches itself for offline use!

--------------------------------------------------------------------
KEEPING YOUR PROGRESS ACROSS UPDATES & DEVICES
--------------------------------------------------------------------
Before switching to a new zip/version (or if testing in file:// mode):
  1. Open the "Profile" tab inside HydroQuest.
  2. Tap "Export Progress Backup (JSON)" to save your XP, streak,
     Mistake Bank, and mastered lessons to a small .json file.
  3. In the updated version, open Profile -> "Import Backup (JSON)"
     to restore everything immediately.

ABOUT
HydroQuest is an independent, unofficial, offline-first study companion
with original explanations, questions, and diagrams. Its topic order is
inspired by public surface-hydrology syllabi; external "Further Reading"
links are provided for reference only. It is not affiliated with or
endorsed by any instructor or university.

Enjoy exploring Surface Hydrology!
`;
}

// ---- Dependency-free ZIP writer (forward-slash entry names, works on every OS) ----
// Windows PowerShell 5.1 Compress-Archive writes backslash entry names, which break
// on Android/iOS/Linux unzippers and static hosts, so we write the archive ourselves.
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function listFilesRecursive(dir, base = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listFilesRecursive(full, base));
    } else if (entry.isFile()) {
      out.push({
        full,
        name: path.relative(base, full).split(path.sep).join('/'),
      });
    }
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

/** Creates a zip with the CONTENTS of `sourceDir` at the archive root. */
function createZip(sourceDir, destinationZip) {
  if (fs.existsSync(destinationZip)) {
    fs.unlinkSync(destinationZip);
  }
  const files = listFilesRecursive(sourceDir);
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  // Fixed DOS timestamp (2024-01-01 00:00) for reproducible archives.
  const dosTime = 0;
  const dosDate = ((2024 - 1980) << 9) | (1 << 5) | 1;

  for (const file of files) {
    const data = fs.readFileSync(file.full);
    const nameBuf = Buffer.from(file.name, 'utf8');
    const compressed = zlib.deflateRawSync(data, { level: 9 });
    const useDeflate = compressed.length < data.length;
    const payload = useDeflate ? compressed : data;
    const method = useDeflate ? 8 : 0;
    const crc = crc32(data);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4); // version needed
    local.writeUInt16LE(0x0800, 6); // UTF-8 names
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(dosTime, 10);
    local.writeUInt16LE(dosDate, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(payload.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    localParts.push(local, nameBuf, payload);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4); // version made by
    central.writeUInt16LE(20, 6); // version needed
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(method, 10);
    central.writeUInt16LE(dosTime, 12);
    central.writeUInt16LE(dosDate, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(payload.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30); // extra
    central.writeUInt16LE(0, 32); // comment
    central.writeUInt16LE(0, 34); // disk
    central.writeUInt16LE(0, 36); // internal attrs
    central.writeUInt32LE(0, 38); // external attrs
    central.writeUInt32LE(offset, 42);
    centralParts.push(central, nameBuf);

    offset += local.length + nameBuf.length + payload.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralBuf.length, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(0, 20);

  fs.writeFileSync(
    destinationZip,
    Buffer.concat([...localParts, centralBuf, end])
  );
  if (!fs.existsSync(destinationZip)) {
    throw new Error(`Failed to create ${destinationZip}`);
  }
}

function formatSizeKb(filePath) {
  const bytes = fs.statSync(filePath).size;
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

function main() {
  try {
    assertLocalStorageGuarded();

    // 1. Build standard PWA into dist/
    runStep('Building standard PWA (dist/)', npmBin, ['run', 'build']);

    // 2. Build standalone IIFE bundle into .standalone-tmp/
    runStep('Building standalone IIFE bundle (.standalone-tmp/)', npxBin, [
      'vite',
      'build',
      '--config',
      'vite.standalone.config.ts',
    ]);

    const bundleJsPath = path.join(tmpDir, 'bundle.js');
    const bundleCssPath = path.join(tmpDir, 'bundle.css');

    if (!fs.existsSync(bundleJsPath)) {
      throw new Error(`Expected standalone JS bundle at ${bundleJsPath}`);
    }
    if (!fs.existsSync(bundleCssPath)) {
      throw new Error(`Expected standalone CSS bundle at ${bundleCssPath}`);
    }

    const jsCode = fs.readFileSync(bundleJsPath, 'utf8');
    const cssCode = fs.readFileSync(bundleCssPath, 'utf8');
    const iconSvg = fs.readFileSync(iconPath, 'utf8');

    // 3. Write standalone HTML and mobile guide into releases/
    fs.mkdirSync(releasesDir, { recursive: true });

    const standaloneHtmlPath = path.join(releasesDir, 'HydroQuest-Standalone.html');
    const guidePath = path.join(releasesDir, 'HOW-TO-OPEN-ON-PHONE.txt');

    const standaloneHtml = buildStandaloneHtml({ jsCode, cssCode, iconSvg });
    fs.writeFileSync(standaloneHtmlPath, standaloneHtml, 'utf8');
    fs.writeFileSync(guidePath, buildHowToGuide(), 'utf8');

    // Sanity check standalone HTML invariants
    if (/type\s*=\s*["']module["']/i.test(standaloneHtml)) {
      throw new Error('Standalone HTML unexpectedly contains type="module".');
    }
    if (/<script[^>]+src=/i.test(standaloneHtml)) {
      throw new Error('Standalone HTML unexpectedly contains an external <script src=...>.');
    }
    if (/<link[^>]+rel=["']stylesheet["']/i.test(standaloneHtml)) {
      throw new Error('Standalone HTML unexpectedly contains an external stylesheet link.');
    }

    // 4. Stage bundle directory and compress both zips
    const bundleStageDir = path.join(tmpDir, 'mobile-bundle-stage');
    const pwaStageDir = path.join(bundleStageDir, 'pwa-site');
    fs.rmSync(bundleStageDir, { recursive: true, force: true });
    fs.mkdirSync(bundleStageDir, { recursive: true });

    fs.copyFileSync(
      standaloneHtmlPath,
      path.join(bundleStageDir, 'HydroQuest-Standalone.html')
    );
    fs.copyFileSync(
      guidePath,
      path.join(bundleStageDir, 'HOW-TO-OPEN-ON-PHONE.txt')
    );
    fs.cpSync(distDir, pwaStageDir, { recursive: true });

    const mobileBundleZip = path.join(releasesDir, 'HydroQuest-mobile-bundle.zip');
    const pwaDistZip = path.join(releasesDir, 'HydroQuest-PWA-dist.zip');

    console.log('\n==> Creating release ZIP archives in releases/');
    createZip(bundleStageDir, mobileBundleZip);
    createZip(distDir, pwaDistZip);

    console.log('\n✓ Mobile release packaging complete:');
    console.log(`  - ${path.relative(repoRoot, standaloneHtmlPath)} (${formatSizeKb(standaloneHtmlPath)})`);
    console.log(`  - ${path.relative(repoRoot, guidePath)} (${formatSizeKb(guidePath)})`);
    console.log(`  - ${path.relative(repoRoot, mobileBundleZip)} (${formatSizeKb(mobileBundleZip)})`);
    console.log(`  - ${path.relative(repoRoot, pwaDistZip)} (${formatSizeKb(pwaDistZip)})`);
  } finally {
    // 5. Always clean up .standalone-tmp/
    if (fs.existsSync(tmpDir)) {
      fs.rmSync(tmpDir, { recursive: true, force: true });
      console.log('✓ Cleaned up .standalone-tmp/');
    }
  }
}

main();
