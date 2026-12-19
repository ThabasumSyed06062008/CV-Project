/**
 * CV IntegrityGuard - File & Asset Integrity Verification Engine
 * Interactive side-by-side SHA-256 comparator with live file hashing,
 * character-level visual diffing, and tamper simulation.
 */

const IntegrityEngine = {
  originalHash: '',
  computedHash: '',
  selectedFile: null,

  init() {
    this.bindEvents();
    this.populateAssetDropdown();
  },

  bindEvents() {
    // Dropzone for integrity checking
    const dropzone = document.getElementById('integrityDropzone');
    const fileInput = document.getElementById('integrityFileInput');

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => fileInput.click());

      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });

      dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('dragover');
      });

      dropzone.addEventListener('drop', async (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          await this.processFile(e.dataTransfer.files[0]);
        }
      });

      fileInput.addEventListener('change', async (e) => {
        if (e.target.files && e.target.files.length > 0) {
          await this.processFile(e.target.files[0]);
        }
      });
    }

    // Registered Asset Select Dropdown
    const assetSelect = document.getElementById('integrityAssetSelect');
    if (assetSelect) {
      assetSelect.addEventListener('change', (e) => {
        const assetId = e.target.value;
        if (!assetId) return;

        const asset = MockData.datasets.find(d => d.id === assetId);
        if (asset) {
          this.setOriginalHash(asset.hash, asset.fileName);
          // If status is TAMPER DETECTED in mock data, simulate tampered computed hash
          if (asset.status === 'TAMPER DETECTED') {
            this.setComputedHash('f049bc88a1493189fa45cc7102e88a914352b09071c35189bc9042e12891fa02');
          } else {
            this.setComputedHash(asset.hash);
          }
          this.performComparison();
        }
      });
    }

    // Manual Original Hash Input
    const originalInput = document.getElementById('manualOriginalHashInput');
    if (originalInput) {
      originalInput.addEventListener('input', (e) => {
        this.originalHash = e.target.value.trim().toLowerCase();
        this.performComparison();
      });
    }

    // Simulate Tamper / Bit-flip button
    const tamperBtn = document.getElementById('btnSimulateTamper');
    if (tamperBtn) {
      tamperBtn.addEventListener('click', () => {
        this.simulateBitFlip();
      });
    }

    // Reset button
    const resetBtn = document.getElementById('btnResetIntegrityCheck');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.reset();
      });
    }
  },

  populateAssetDropdown() {
    const select = document.getElementById('integrityAssetSelect');
    if (!select) return;

    select.innerHTML = '<option value="">-- Or Choose a Registered Defence Asset --</option>';
    MockData.datasets.forEach(ds => {
      const opt = document.createElement('option');
      opt.value = ds.id;
      opt.textContent = `[${ds.id}] ${ds.fileName} (${ds.status})`;
      select.appendChild(opt);
    });

    // Default select first item
    if (MockData.datasets.length > 0) {
      select.value = MockData.datasets[0].id;
      const asset = MockData.datasets[0];
      this.setOriginalHash(asset.hash, asset.fileName);
      this.setComputedHash(asset.hash);
      this.performComparison();
    }
  },

  async processFile(file) {
    this.selectedFile = file;
    const infoEl = document.getElementById('integritySelectedFileInfo');
    if (infoEl) {
      infoEl.innerHTML = `
        <i class="fas fa-file-shield text-info"></i>
        <span><strong>${file.name}</strong> (${(file.size / 1024 / 1024).toFixed(2)} MB)</span>
      `;
      infoEl.style.display = 'flex';
    }

    // If an asset is selected, verify via backend
    if (this.selectedAssetId) {
      const form = new FormData();
      form.append('asset_id', this.selectedAssetId);
      form.append('file', file);
      try {
        const resp = await fetch('/api/verify', {
          method: 'POST',
          body: form
        });
        const data = await resp.json();
        if (!resp.ok) throw new Error(data.error || 'Verification failed');
        this.setOriginalHash(data.original_hash, file.name);
        this.setComputedHash(data.current_hash);
        this.displayVerificationResult(data);
      } catch (err) {
        console.error('Verification error', err);
        window.App.showNotification(err.message, 'error');
        this.setComputedHash('');
        this.performComparison();
      }
      return;
    }

    // No asset selected – compute hash locally (fallback/demo mode)
    const computedEl = document.getElementById('computedHashDisplay');
    if (computedEl) {
      computedEl.innerHTML = '<span class="text-muted"><i class="fas fa-spinner fa-spin"></i> Calculating SHA-256 via Web Crypto API...</span>';
    }
    try {
      const realHash = await CryptoUtils.computeSHA256(file);
      this.setComputedHash(realHash);
      if (!this.originalHash) this.setOriginalHash(realHash, file.name);
      this.performComparison();
      window.App.showNotification(`Computed SHA-256 for ${file.name}`, 'info');
    } catch (err) {
      console.error('File hashing failed:', err);
      window.App.showNotification('Error hashing file', 'error');
    }
  },

  setOriginalHash(hash, label = '') {
    this.originalHash = hash.trim().toLowerCase();
    const display = document.getElementById('originalHashDisplay');
    const input = document.getElementById('manualOriginalHashInput');
    if (display) display.textContent = this.originalHash;
    if (input) input.value = this.originalHash;
    const labelEl = document.getElementById('originalHashLabel');
    if (labelEl && label) labelEl.textContent = `Expected Baseline Hash (${label})`;
  },

  setComputedHash(hash) {
    this.computedHash = hash.trim().toLowerCase();
    const display = document.getElementById('computedHashDisplay');
    if (display) display.textContent = this.computedHash || 'Waiting for file or hash...';
  },

  displayVerificationResult(data) {
    const status = data.status;
    const msg = status === 'VERIFIED' ? '✅ Integrity VERIFIED' : '⚠️ Integrity COMPROMISED (TAMPERED)';
    window.App.showNotification(msg, status === 'VERIFIED' ? 'success' : 'alert');
    // The UI already reflects original/computed hashes, just run comparison again
    this.performComparison();
  },

  simulateBitFlip() {
    if (!this.computedHash) {
      this.setComputedHash('8f43be71c99026338b556f0814a6e01a88b56d35368a1d7f12e8412e612bbd89');
    }
    let chars = this.computedHash.split('');
    const corruptIndices = [8, 9, 10, 11, 24, 25];
    corruptIndices.forEach(idx => {
      chars[idx] = (chars[idx] === 'a') ? 'f' : (chars[idx] === '0' ? '9' : 'c');
    });
    this.setComputedHash(chars.join(''));
    this.performComparison();
    window.App.showNotification('Adversarial Bit‑Flip Injected into payload!', 'alert');
  },

  performComparison() {
    const verdictBanner = document.getElementById('integrityVerdictBanner');
    const diffContainer = document.getElementById('hashDiffVisualizer');
    const similarityEl = document.getElementById('hashSimilarityMetric');
    const mismatchCountEl = document.getElementById('hashMismatchCount');

    if (!this.originalHash || !this.computedHash) {
      if (verdictBanner) verdictBanner.style.display = 'none';
      return;
    }

    const result = CryptoUtils.compareHashes(this.originalHash, this.computedHash);
    if (similarityEl) similarityEl.textContent = `${result.similarity}%`;
    if (mismatchCountEl) mismatchCountEl.textContent = `${result.diffCount} bit‑diffs`;

    // Visual diff
    if (diffContainer) {
      let diffHtml = '';
      const maxLen = Math.max(this.originalHash.length, this.computedHash.length);
      for (let i = 0; i < maxLen; i++) {
        const c1 = this.originalHash[i] || '-';
        const c2 = this.computedHash[i] || '-';
        if (c1 === c2) {
          diffHtml += `<span style="color: #34d399;" title="Position ${i}: Match (${c1})">${c2}</span>`;
        } else {
          diffHtml += `<span style="color: #f43f5e; background: rgba(244,63,94,0.25); font-weight: bold; text-decoration: underline;" title="Position ${i}: Mismatch! Expected '${c1}' vs Got '${c2}'">${c2}</span>`;
        }
      }
      diffContainer.innerHTML = diffHtml;
    }

    // Verdict banner
    if (verdictBanner) {
      verdictBanner.style.display = 'flex';
      if (result.match) {
        verdictBanner.className = 'verdict-banner verified';
        verdictBanner.innerHTML = `
          <div class="verdict-title"><i class="fas fa-shield-check"></i> 100% CRYPTOGRAPHIC INTEGRITY VERIFIED</div>
          <p style="margin:0; font-size: 0.88rem; color: #a7f3d0;">
            The asset SHA-256 checksum matches the registered baseline bit‑for‑bit. No tampering detected.
          </p>
          <div style="margin-top: 6px;"><span class="cyber-badge verified"><i class="fas fa-check"></i> NOTARIZED DEFENCE RECORD</span></div>
        `;
      } else {
        verdictBanner.className = 'verdict-banner tampered';
        verdictBanner.innerHTML = `
          <div class="verdict-title"><i class="fas fa-triangle-exclamation"></i> TAMPER DETECTED: CHECKSUM MISMATCH</div>
          <p style="margin:0; font-size: 0.88rem; color: #fecdd3;">
            Computed SHA-256 diverges from expected baseline at <strong>${result.diffCount}</strong> positions (${result.similarity}% similarity).
          </p>
          <div style="margin-top: 6px;"><span class="cyber-badge tampered"><i class="fas fa-ban"></i> SECURITY INCIDENT FLAGGED</span></div>
        `;
      }
    }
  },

  reset() {
    this.selectedAssetId = null;
    this.originalHash = '';
    this.computedHash = '';
    const originalDisplay = document.getElementById('originalHashDisplay');
    const computedDisplay = document.getElementById('computedHashDisplay');
    const input = document.getElementById('manualOriginalHashInput');
    const verdict = document.getElementById('integrityVerdictBanner');
    const fileInfo = document.getElementById('integritySelectedFileInfo');
    const diffContainer = document.getElementById('hashDiffVisualizer');
    const assetSelect = document.getElementById('integrityAssetSelect');

    if (originalDisplay) originalDisplay.textContent = 'Waiting for input...';
    if (computedDisplay) computedDisplay.textContent = 'Waiting for file or hash...';
    if (input) input.value = '';
    if (verdict) verdict.style.display = 'none';
    if (fileInfo) fileInfo.style.display = 'none';
    if (diffContainer) diffContainer.innerHTML = '<span class="text-muted">Perform comparison to visualize bit‑diff...</span>';
    if (assetSelect) assetSelect.value = '';
  }
};

window.IntegrityEngine = IntegrityEngine;
