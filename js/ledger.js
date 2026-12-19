/**
 * CV IntegrityGuard - Blockchain Ledger Explorer & Notarization Engine
 * Manages block explorer stream, immutable transaction tables,
 * transaction detail inspection modals, and simulated block consensus.
 */

const LedgerExplorer = {
  currentFilter: 'ALL',
  searchQuery: '',

  init() {
    this.renderBlocks();
    this.renderTransactions();
    this.bindEvents();
  },

  bindEvents() {
    // Search input
    const searchInput = document.getElementById('ledgerSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderTransactions();
      });
    }

    // Status filter tabs/buttons
    document.querySelectorAll('[data-ledger-filter]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('[data-ledger-filter]').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        this.currentFilter = e.currentTarget.getAttribute('data-ledger-filter');
        this.renderTransactions();
      });
    });

    // Mine / Seal new block button
    const mineBtn = document.getElementById('btnSimulateMineBlock');
    if (mineBtn) {
      mineBtn.addEventListener('click', () => {
        this.simulateMineNewBlock();
      });
    }
  },

  renderBlocks() {
    const streamContainer = document.getElementById('ledgerBlockStream');
    if (!streamContainer) return;

    streamContainer.innerHTML = '';
    MockData.ledgerBlocks.forEach(blk => {
      const card = document.createElement('div');
      card.className = 'block-card';
      card.innerHTML = `
        <div class="block-card-header">
          <div class="block-height"><i class="fas fa-cube"></i> BLOCK #${blk.height}</div>
          <span class="cyber-badge purple"><i class="fas fa-network-wired"></i> FINALIZED</span>
        </div>
        <div style="font-size: 0.76rem; color: var(--text-muted); margin-bottom: 6px;">
          <strong>Block Hash:</strong>
          <div class="hash-pill" style="max-width: 100%; margin-top: 2px;" onclick="CryptoUtils.copyToClipboard('${blk.hash}', 'Block Hash')">
            <span class="hash-text">${CryptoUtils.formatHash(blk.hash, 10, 8)}</span>
            <i class="far fa-copy"></i>
          </div>
        </div>
        <div style="font-size: 0.74rem; color: var(--text-dim); display: flex; justify-content: space-between; margin-top: 8px;">
          <span><i class="fas fa-receipt"></i> ${blk.txCount} Txns</span>
          <span><i class="fas fa-server"></i> ${blk.validator.split(' ')[0]}</span>
          <span><i class="far fa-clock"></i> ${blk.timestamp.split(' ')[1]}</span>
        </div>
      `;
      streamContainer.appendChild(card);
    });
  },

  renderTransactions() {
    const tableBody = document.getElementById('ledgerTransactionsTableBody');
    if (!tableBody) return;

    let filtered = MockData.ledgerTransactions.filter(tx => {
      const matchesSearch = 
        tx.txId.toLowerCase().includes(this.searchQuery) ||
        tx.assetId.toLowerCase().includes(this.searchQuery) ||
        tx.assetName.toLowerCase().includes(this.searchQuery) ||
        tx.contributor.toLowerCase().includes(this.searchQuery) ||
        tx.hash.toLowerCase().includes(this.searchQuery);

      const matchesStatus = 
        this.currentFilter === 'ALL' ||
        (this.currentFilter === 'COMMITTED' && tx.status === 'COMMITTED') ||
        (this.currentFilter === 'FLAGGED' && tx.status === 'FLAGGED_TAMPER');

      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center py-4 text-muted">
            <i class="fas fa-search me-2"></i> No blockchain ledger records matching query.
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered.map(tx => {
      const isCommitted = tx.status === 'COMMITTED';
      const statusBadge = isCommitted
        ? '<span class="cyber-badge verified"><i class="fas fa-link"></i> COMMITTED</span>'
        : '<span class="cyber-badge tampered"><i class="fas fa-triangle-exclamation"></i> FLAGGED_TAMPER</span>';

      return `
        <tr>
          <td>
            <div class="d-flex align-items-center gap-2">
              <span class="text-info fw-bold">${tx.assetId}</span>
              <div style="font-size: 0.75rem; color: var(--text-muted);">${tx.assetName}</div>
            </div>
          </td>
          <td>
            <div class="hash-pill" onclick="CryptoUtils.copyToClipboard('${tx.hash}', 'Asset Hash')">
              <span class="hash-text">${CryptoUtils.formatHash(tx.hash, 8, 6)}</span>
              <i class="far fa-copy"></i>
            </div>
          </td>
          <td>
            <div style="font-weight: 500;">${tx.contributor}</div>
          </td>
          <td>
            <span class="cyber-badge purple"><i class="fas fa-cube"></i> #${tx.block}</span>
          </td>
          <td>
            <div class="hash-pill" onclick="CryptoUtils.copyToClipboard('${tx.txId}', 'Transaction ID')">
              <span class="hash-text">${CryptoUtils.formatHash(tx.txId, 8, 6)}</span>
              <i class="far fa-copy"></i>
            </div>
          </td>
          <td>
            <div style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted);">${tx.timestamp}</div>
          </td>
          <td>
            ${statusBadge}
          </td>
          <td class="text-end">
            <button class="btn-cyber-action" onclick="LedgerExplorer.inspectTransaction('${tx.txId}')" title="Inspect Ledger Receipt">
              <i class="fas fa-magnifying-glass"></i> Proof
            </button>
          </td>
        </tr>
      `;
    }).join('');
  },

  inspectTransaction(txId) {
    const tx = MockData.ledgerTransactions.find(t => t.txId === txId);
    if (!tx) return;

    const modalBody = document.getElementById('ledgerTxModalBody');
    if (modalBody) {
      modalBody.innerHTML = `
        <div class="mb-3">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="cyber-badge purple"><i class="fas fa-link"></i> DEFENCE LEDGER PROOF RECEIPT</span>
            <span class="text-muted" style="font-family: var(--font-mono); font-size: 0.75rem;">Block #${tx.block}</span>
          </div>
          <h5 style="color: var(--cyan-core); font-family: var(--font-tech); font-weight: 700;">
            ${tx.assetName} (${tx.assetId})
          </h5>
        </div>

        <div class="bg-dark p-3 rounded mb-3 border border-secondary" style="font-family: var(--font-mono); font-size: 0.8rem;">
          <div class="mb-2"><strong>Transaction ID:</strong> <span class="text-info">${tx.txId}</span></div>
          <div class="mb-2"><strong>Asset SHA-256:</strong> <span class="text-light">${tx.hash}</span></div>
          <div class="mb-2"><strong>Signer / Contributor:</strong> <span class="text-light">${tx.contributor}</span></div>
          <div class="mb-2"><strong>Consensus Engine:</strong> <span class="text-light">PBFT Defence Multi-Sig Protocol v2.4</span></div>
          <div class="mb-2"><strong>Timestamp:</strong> <span class="text-muted">${tx.timestamp} (UTC+05:30)</span></div>
          <div><strong>Merkle Verification Path:</strong> <span class="text-success">[Valid 3-tier Cryptographic Proof Confirmed]</span></div>
        </div>

        <div class="p-2 border rounded" style="background: rgba(0, 240, 255, 0.04); border-color: var(--border-subtle) !important;">
          <div style="font-family: var(--font-tech); font-weight: 700; color: var(--cyan-core); margin-bottom: 4px;">
            <i class="fas fa-file-contract"></i> SMART CONTRACT INVOCATION
          </div>
          <div style="font-size: 0.78rem; color: var(--text-main);">
            Contract <code>0xCV_INTEGRITY_REGISTRY_V1</code> automatically notarized this hash. 
            Once recorded on the ledger, modifications or retroactive deletions are mathematically impossible.
          </div>
        </div>
      `;
    }

    window.App.openModal('ledgerTxDetailModal');
  },

  simulateMineNewBlock() {
    MockData.stats.blockHeight += 1;
    const newHeight = MockData.stats.blockHeight;
    const newHash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join('');
    const prevHash = MockData.ledgerBlocks[0].hash;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);

    const newBlock = {
      height: newHeight,
      hash: newHash,
      prevHash: prevHash,
      merkleRoot: '0x' + Array.from({length: 32}, () => Math.floor(Math.random() * 16).toString(16)).join(''),
      txCount: Math.floor(Math.random() * 8) + 4,
      timestamp: now,
      validator: 'Consensus-Node-Alpha (DRDO Cyber Wing)',
      gasUsed: `${Math.floor(Math.random() * 60000) + 120000} gwei`
    };

    MockData.ledgerBlocks.unshift(newBlock);
    if (MockData.ledgerBlocks.length > 5) MockData.ledgerBlocks.pop();

    this.renderBlocks();

    // Update Telemetry on Sidebar/Header
    const blockEl = document.getElementById('telemetryBlockHeight');
    if (blockEl) blockEl.textContent = `#${newHeight}`;

    window.App.showNotification(`Block #${newHeight} sealed & confirmed across 28 nodes!`, 'success');
  }
};

window.LedgerExplorer = LedgerExplorer;
