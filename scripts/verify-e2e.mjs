import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const APP_DIR = path.resolve(import.meta.dirname, '..');

function detectBrowserExecutable() {
  const candidates = [
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);

  for (const exe of candidates) {
    if (fs.existsSync(exe)) return exe;
  }
  throw new Error(
    'Could not find local Edge or Chrome executable. Checked: ' + candidates.join(', ')
  );
}

function getFreePort(preferredPort = 4173) {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', () => {
      const fallback = net.createServer();
      fallback.unref();
      fallback.on('error', reject);
      fallback.listen(0, '127.0.0.1', () => {
        const addr = fallback.address();
        const p = typeof addr === 'object' && addr ? addr.port : 4173;
        fallback.close(() => resolve(p));
      });
    });
    server.listen(preferredPort, '127.0.0.1', () => {
      const addr = server.address();
      const p = typeof addr === 'object' && addr ? addr.port : preferredPort;
      server.close(() => resolve(p));
    });
  });
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not respond at ${url} within ${timeoutMs}ms`);
}

function killProcessTree(child) {
  if (!child || !child.pid) return;
  try {
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
        stdio: 'ignore',
      });
    } else {
      child.kill('SIGTERM');
    }
  } catch {
    // ignore cleanup errors
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(`E2E Assertion Failed: ${message}`);
  }
}

async function assertNoHorizontalOverflow(page, label) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  assert(
    metrics.scrollWidth <= metrics.innerWidth,
    `${label}: horizontal overflow detected (scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth})`
  );
}

async function main() {
  const executablePath = detectBrowserExecutable();
  const port = await getFreePort(4173);
  const baseUrl = `http://127.0.0.1:${port}`;
  const viteBin = path.join(APP_DIR, 'node_modules', 'vite', 'bin', 'vite.js');

  console.log(`[E2E] Browser: ${executablePath}`);
  console.log(`[E2E] Starting vite preview on ${baseUrl}...`);

  const previewProc = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
    {
      cwd: APP_DIR,
      stdio: ['ignore', 'pipe', 'pipe'],
    }
  );

  let serverStdout = '';
  let serverStderr = '';
  previewProc.stdout?.on('data', (chunk) => {
    serverStdout += chunk.toString();
  });
  previewProc.stderr?.on('data', (chunk) => {
    serverStderr += chunk.toString();
  });

  let browser;

  try {
    await waitForServer(baseUrl, 25000);
    console.log('[E2E] Preview server is up.');

    // 1. Verify /local-materials/ETS_Sample_Audio/01_Part1_Q1-Q2.wav responds 200 & 206 Range
    const wavFullRes = await fetch(`${baseUrl}/local-materials/ETS_Sample_Audio/01_Part1_Q1-Q2.wav`);
    assert(
      wavFullRes.status === 200,
      `Expected 200 for ETS WAV file, got ${wavFullRes.status}`
    );
    const wavRangeRes = await fetch(`${baseUrl}/local-materials/ETS_Sample_Audio/01_Part1_Q1-Q2.wav`, {
      headers: { Range: 'bytes=0-1023' },
    });
    assert(
      wavRangeRes.status === 206,
      `Expected 206 Partial Content for Range request, got ${wavRangeRes.status}`
    );
    console.log('[E2E] Local ETS WAV streaming (200 & 206) verified.');

    browser = await chromium.launch({
      executablePath,
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });

    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
    });
    const page = await context.newPage();

    const runtimeErrors = [];
    const expectedOfflineErrors = [];
    let isOfflinePhase = false;

    page.on('pageerror', (err) => {
      runtimeErrors.push(`pageerror: ${err.message}`);
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // When intentionally offline, Chromium logs net::ERR_INTERNET_DISCONNECTED for uncached /local-materials/__index.json
        if (
          isOfflinePhase &&
          (text.includes('ERR_INTERNET_DISCONNECTED') || text.includes('Failed to load resource'))
        ) {
          expectedOfflineErrors.push(text);
          return;
        }
        runtimeErrors.push(`console.error: ${text}`);
      }
    });

    // 2. Initial online load + Service Worker readiness + reload so SW caches shell & chunks
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      if ('serviceWorker' in navigator) {
        await navigator.serviceWorker.ready;
      }
    });
    // Wait briefly for App.tsx background loadAllBuiltInQuestions() to fetch test1..4 chunks into SW cache
    await page.waitForTimeout(800);
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    // 3. Verify all views at 1280x720 & 1920x1080 with zero console/page errors & zero overflow
    console.log('[E2E] Verifying 1280x720 & 1920x1080 layouts across all tabs...');
    await page.setViewportSize({ width: 1280, height: 720 });
    await assertNoHorizontalOverflow(page, 'Dashboard @ 1280x720');

    await page.setViewportSize({ width: 1920, height: 1080 });
    await assertNoHorizontalOverflow(page, 'Dashboard @ 1920x1080');

    // Back to 1280x720 (laptop baseline) and navigate through all tabs
    await page.setViewportSize({ width: 1280, height: 720 });

    const navLabels = [
      'Lộ trình 24 Ngày',
      'Từ vựng FSRS',
      'Kho Lỗi Sai',
      'Tự nhập & Đồng bộ',
      'Thi CBT 200Q',
    ];
    for (const label of navLabels) {
      await page.getByRole('button', { name: new RegExp(label, 'i') }).first().click();
      await page.waitForTimeout(250);
      await assertNoHorizontalOverflow(page, `${label} @ 1280x720`);
    }

    // 4. Switch to OFFLINE mode (true offline laptop simulation)
    console.log('[E2E] Switching browser context to offline mode (setOffline(true))...');
    isOfflinePhase = true;
    await context.setOffline(true);

    // 4A. Instant-Explain Practice Mode + AudioDeck controls + 1280x720 & 1920x1080 CBT Split-Pane check
    const mainRegion = page.locator('main');
    const instantButtons = mainRegion.getByRole('button', { name: /Giải thích tức thì/i });
    await instantButtons.first().click();
    await page.getByText(/Q1 \(1\/200\)/i).waitFor({ timeout: 10000 });

    await page.setViewportSize({ width: 1280, height: 720 });
    await assertNoHorizontalOverflow(page, 'CBT Split-Pane @ 1280x720');
    await page.setViewportSize({ width: 1920, height: 1080 });
    await assertNoHorizontalOverflow(page, 'CBT Split-Pane @ 1920x1080');
    await page.setViewportSize({ width: 1280, height: 720 });

    // AudioDeck controls: Play -> Pause -> Replay -> Speed change (1.25x) -> Transcript toggle
    const playBtn = page.getByRole('button', { name: /^Phát audio$/i });
    await playBtn.click();
    await page.getByRole('button', { name: /^Tạm dừng$/i }).waitFor({ timeout: 5000 });
    await page.getByRole('button', { name: /^Tạm dừng$/i }).click();
    await page.getByRole('button', { name: /Nghe lại từ đầu/i }).click();
    await page.getByRole('button', { name: /^1\.25x$/i }).click();
    await page.getByRole('button', { name: /Transcript/i }).first().click();
    await page.waitForTimeout(200);
    console.log('[E2E] AudioDeck offline Play/Pause/Replay/Speed/Transcript verified.');

    // Instant-Explain: pick option (A) -> immediate explanation + Trap Comparison visible
    await page.getByRole('button', { name: /Nghe phương án \(A\)/i }).click();
    await page.getByText(/Đối chiếu bẫy:/i).waitFor({ timeout: 5000 });
    await page.getByRole('button', { name: /Lưu vào Kho Lỗi/i }).click();
    await page.getByText(/Đã lưu vào Kho Lỗi ✓/i).waitFor({ timeout: 5000 });
    console.log('[E2E] Instant-Explain + Trap Comparison + Save to Error Log verified offline.');

    // Exit back to CBT Library
    await page.getByRole('button', { name: /^Thoát$/i }).click();
    await page.getByText(/Phòng Thi Máy Tính \(CBT\)/i).waitFor({ timeout: 10000 });

    // 4B. Full 200Q CBT Exam Mode: answer & flag -> reload offline -> draft restored -> Submit -> scaled 10-990 breakdown
    await mainRegion.getByRole('button', { name: /^Thi CBT 200Q$/i }).first().click();
    await page.getByText(/Q1 \(1\/200\)/i).waitFor({ timeout: 10000 });

    await page.getByRole('button', { name: /^Gắn cờ$/i }).click();
    await page.getByRole('button', { name: /Nghe phương án \(B\)/i }).click();
    await page.getByRole('button', { name: /Câu tiếp theo/i }).click();
    await page.getByText(/Q2 \(2\/200\)/i).waitFor({ timeout: 5000 });
    await page.getByRole('button', { name: /Nghe phương án \(C\)/i }).click();

    // Wait until state + localStorage draft reflect both answers before reloading offline
    await page.getByText(/Đã chọn 2\/200/i).waitFor({ timeout: 5000 });
    await page.waitForFunction(() => {
      try {
        const raw = window.localStorage.getItem('toeic850_active_cbt_session_v1');
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        return (
          parsed &&
          parsed.testId === 'full-test-1' &&
          parsed.mode === 'exam' &&
          Object.keys(parsed.answers || {}).length >= 2
        );
      } catch {
        return false;
      }
    });

    await page.reload({ waitUntil: 'load' });
    await page.getByRole('button', { name: /Thi CBT 200Q/i }).first().click();
    await page.getByText(/Phòng Thi Máy Tính \(CBT\)/i).waitFor({ timeout: 10000 });
    await mainRegion.getByRole('button', { name: /^Thi CBT 200Q$/i }).first().click();
    await page.getByText(/Đã khôi phục phiên làm bài đang dở/i).waitFor({ timeout: 10000 });
    await page.getByText(/Đã chọn 2\/200/i).waitFor({ timeout: 5000 });

    // Submit Full 200Q CBT -> scaled 10-990 Part breakdown rendered
    await page.getByRole('button', { name: /^Nộp bài$/i }).click();
    await page.getByText(/KẾT QUẢ BÀI THI CBT • THANG ĐIỂM 10–990/i).waitFor({ timeout: 5000 });
    await page.getByText(/Phân tích độ chính xác 7 Part/i).waitFor({ timeout: 5000 });
    console.log('[E2E] Full 200Q CBT Exam draft restore across offline reload & Submit scaled breakdown verified.');

    // Exit back to Library (sidebar auto-restores when CBT runner closes)
    await page.getByRole('button', { name: /Về Thư viện Đề/i }).click();
    await page.getByText(/Phòng Thi Máy Tính \(CBT\)/i).waitFor({ timeout: 10000 });
    await page.getByRole('button', { name: /Từ vựng FSRS/i }).first().waitFor({ timeout: 5000 });

    // 4C. Vocab Fast-Learn Offline (Quick Context Cloze + Confusable Trap Quiz)
    await page.getByRole('button', { name: /Từ vựng FSRS/i }).first().click();
    await page.getByRole('button', { name: /Quick Context Cloze/i }).click();
    await page.getByText(/Quick Context Cloze • Chọn từ phù hợp/i).waitFor({ timeout: 5000 });
    await page.getByRole('button', { name: /^[A-D]\./i }).first().click();
    await page.getByRole('button', { name: /Câu tiếp theo/i }).waitFor({ timeout: 5000 });

    await page.getByRole('button', { name: /Confusable Trap Quiz/i }).click();
    await page.getByText(/Đối chiếu cặp từ dễ nhầm/i).waitFor({ timeout: 5000 });
    await page.getByRole('button', { name: /^[A-D]\./i }).first().click();
    await page.getByText(/So sánh cặp từ:/i).waitFor({ timeout: 5000 });
    console.log('[E2E] Vocab Fast-Learn modes verified offline.');

    // 4D. 24-Day Plan mission toggle + Custom Test import + reload persistence offline
    await page.getByRole('button', { name: /Lộ trình 24 Ngày/i }).first().click();
    const firstMissionBtn = page.getByRole('button', { name: /Đánh dấu hoàn thành/i }).first();
    await firstMissionBtn.click();

    await page.getByRole('button', { name: /Tự nhập & Đồng bộ/i }).first().click();
    await page.getByRole('button', { name: /Nạp thử mẫu CSV/i }).click();
    await page.getByRole('button', { name: /Lưu Bộ Đề vào IndexedDB/i }).click();
    await page.getByText(/Kho Bộ Đề Đã Lưu Trong IndexedDB \(1\)/i).waitFor({ timeout: 5000 });

    // Reload offline and confirm both mission completion & imported IndexedDB custom package persisted!
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Lộ trình 24 Ngày/i }).first().click();
    await page.getByText(/1\/8 phiên/i).waitFor({ timeout: 5000 });

    await page.getByRole('button', { name: /Tự nhập & Đồng bộ/i }).first().click();
    await page.getByText(/Kho Bộ Đề Đã Lưu Trong IndexedDB \(1\)/i).waitFor({ timeout: 5000 });
    await page.getByText(/Bộ Đề Mẫu CSV \(3 câu\)/i).waitFor({ timeout: 5000 });
    console.log('[E2E] Offline reload persistence for Mission & IndexedDB Custom Package verified.');

    assert(
      runtimeErrors.length === 0,
      `Runtime errors captured:\n${runtimeErrors.join('\n')}`
    );

    console.log(
      `[E2E] ALL CHECKS PASSED! (0 unexpected runtime errors; ${expectedOfflineErrors.length} expected offline local-materials probe logs ignored).`
    );
  } catch (err) {
    console.error('[E2E] FAILED:', err);
    try {
      const pages = browser?.contexts().flatMap((c) => c.pages()) ?? [];
      if (pages[0]) {
        const snap = await pages[0].evaluate(() => ({
          url: window.location.href,
          draft: window.localStorage.getItem('toeic850_active_cbt_session_v1'),
          text: document.body?.innerText?.slice(0, 600) ?? '',
        }));
        console.error('[E2E Page Snapshot]:', JSON.stringify(snap, null, 2));
      }
    } catch {
      // ignore snapshot error
    }
    if (serverStdout) console.error('[vite preview stdout]:\n', serverStdout);
    if (serverStderr) console.error('[vite preview stderr]:\n', serverStderr);
    process.exitCode = 1;
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
    killProcessTree(previewProc);
  }
}

await main();
