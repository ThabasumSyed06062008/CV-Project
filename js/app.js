/**
 * CV IntegrityGuard - Main Application Controller
 * Manages SPA view routing, authentication session, notifications,
 * dataset & model registries, contributor roster, audit logging and UI events.
 */

const App = {
  currentView: 'dashboard',
  currentUser: {
    name: 'Col. Vikram Sharma',
    callsign: 'CYBER-ALPHA-01',
    role: 'Lead Security Officer',
    clearance: 'TOP SECRET // LVL 5',
    clearanceLevel: 5,
    avatar: 'VS',
    authenticated: true
  },

  init() {
    this.initSession();
    this.bindNavigation();
    this.bindTopHeader();
    this.initDataRegistry();
    this.initModelRegistry();
    this.initContributors();
    this.initAuditHistory();
    this.initTelemetryTicker();
    
    // Sub-module initializations
    if (window.CyberCharts) CyberCharts.init();
    if (window.InferenceStudio) InferenceStudio.init();
    if (window.IntegrityEngine) IntegrityEngine.init();
    if (window.LedgerExplorer) LedgerExplorer.init();

    // Default view
    this.switchView(this.currentUser.authenticated ? 'dashboard' : 'login');
  },

  initSession() {
    // Check if session stored or default to authenticated for smooth previewing
    const authState = sessionStorage.getItem('cv_auth_state');
    if (authState === 'false') {
      this.currentUser.authenticated = false;
    }
  },

  bindNavigation() {
    // Sidebar nav links
    document.querySelectorAll('[data-view-target]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetView = e.currentTarget.getAttribute('data-view-target');
        this.switchView(targetView);

        // Close mobile drawer if open
        const sidebar = document.getElementById('sidebarWrapper');
        if (sidebar) sidebar.classList.remove('mobile-open');
      });
    });

    // Mobile sidebar toggle button
    const toggleBtn = document.getElementById('sidebarToggleBtn');
    const sidebar = document.getElementById('sidebarWrapper');
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('mobile-open');
      });
    }

    // Login Form Submission
    const loginForm = document.getElementById('defenceLoginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const officerId = document.getElementById('loginOfficerId').value || 'DEF-OFFICER-701';
        const clearance = document.getElementById('loginClearanceSelect').value || 'TOP SECRET // LVL 5';
        this.authenticateUser(officerId, clearance);
      });
    }

    // Demo Bypass Buttons on Login Screen
    const bypassLead = document.getElementById('btnDemoLoginLead');
    if (bypassLead) {
      bypassLead.addEventListener('click', () => {
        this.authenticateUser('Col. Vikram Sharma', 'TOP SECRET // LVL 5', 'Lead Security Officer');
      });
    }

    const bypassContributor = document.getElementById('btnDemoLoginContributor');
    if (bypassContributor) {
      bypassContributor.addEventListener('click', () => {
        this.authenticateUser('Dr. Ananya Rao', 'SECRET // LVL 4', 'Lead AI Contributor (DRDO)');
      });
    }

    // Logout Button
    const logoutBtn = document.getElementById('btnLogout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        this.logout();
      });
    }
  },

  authenticateUser(name, clearance, role = 'Security Clearance Officer') {
    this.currentUser.authenticated = true;
    this.currentUser.name = name;
    this.currentUser.clearance = clearance;
    this.currentUser.role = role;
    this.currentUser.avatar = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'DEF';
    sessionStorage.setItem('cv_auth_state', 'true');

    // Update Header Pill
    const clearanceBadge = document.getElementById('headerClearanceBadge');
    if (clearanceBadge) clearanceBadge.innerHTML = `<i class="fas fa-shield-halved"></i> ${clearance}`;

    const userNameEl = document.getElementById('headerUserName');
    if (userNameEl) userNameEl.textContent = name;

    const userRoleEl = document.getElementById('headerUserRole');
    if (userRoleEl) userRoleEl.textContent = role;

    const userAvatarEl = document.getElementById('headerUserAvatar');
    if (userAvatarEl) userAvatarEl.textContent = this.currentUser.avatar;

    this.showNotification(`Security Clearance Authenticated: ${clearance}`, 'success');
    this.switchView('dashboard');
  },

  logout() {
    this.currentUser.authenticated = false;
    sessionStorage.setItem('cv_auth_state', 'false');
    this.showNotification('Terminal session terminated. Re-authentication required.', 'alert');
    this.switchView('login');
  },

  switchView(viewId) {
    // If not authenticated and trying to access protected view, redirect to login
    if (!this.currentUser.authenticated && viewId !== 'login') {
      viewId = 'login';
    }

    this.currentView = viewId;

    // Toggle View Containers
    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
    const targetSection = document.getElementById(`view-${viewId}`);
    if (targetSection) {
      targetSection.classList.add('active');
    }

    // Toggle Sidebar active link
    document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-view-target') === viewId) {
        link.classList.add('active');
      }
    });

    // Hide sidebar and topbar on Login screen
    const sidebar = document.getElementById('sidebarWrapper');
    const topbar = document.getElementById('topCommandBar');
    const classification = document.querySelector('.defence-classification-bar');

    if (viewId === 'login') {
      if (sidebar) sidebar.style.display = 'none';
      if (topbar) topbar.style.display = 'none';
      const main = document.querySelector('.main-wrapper');
      if (main) main.style.marginLeft = '0';
    } else {
      if (sidebar) sidebar.style.display = 'flex';
      if (topbar) topbar.style.display = 'flex';
      const main = document.querySelector('.main-wrapper');
      if (main && window.innerWidth > 992) main.style.marginLeft = 'var(--sidebar-width)';
    }

    // Update Page Title in Topbar
    const titleEl = document.getElementById('pageTitleText');
    const subtitleEl = document.getElementById('pageSubtitleText');
    if (titleEl && subtitleEl) {
      const titles = {
        'dashboard': ['Command Overview', 'Real-time multi-contributor CV pipeline security telemetry'],
        'data-registry': ['Data Registry', 'Cryptographic SHA-256 catalog of training datasets & surveillance frames'],
        'model-registry': ['Model Registry', 'Immutable AI weights repository with cryptographic checksum validation'],
        'inference-verification': ['Inference Verification', 'Computer Vision target detection and tensor seal notary'],
        'integrity-verification': ['Integrity Verification', 'Character-level cryptographic diffing & adversarial tamper detector'],
        'blockchain-ledger': ['Blockchain Ledger', 'Permissioned defence ledger stream with Merkle proof consensus'],
        'contributors': ['Contributors Directory', 'Multi-lab clearance rosters, public keys, and reputation scores'],
        'audit-history': ['Audit History', 'Chronological immutable security event logs and tamper alerts']
      };

      if (titles[viewId]) {
        titleEl.textContent = titles[viewId][0];
        subtitleEl.textContent = titles[viewId][1];
      }
    }

    // Trigger chart resize if navigating to dashboard
    if (viewId === 'dashboard' && window.CyberCharts) {
      setTimeout(() => {
        if (CyberCharts.integrityChartInstance) CyberCharts.integrityChartInstance.resize();
        if (CyberCharts.contributorChartInstance) CyberCharts.contributorChartInstance.resize();
      }, 100);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  bindTopHeader() {
    // Notification dropdown panel toggle
    const notifBtn = document.getElementById('btnToggleNotifications');
    const notifPanel = document.getElementById('notificationsPanel');
    if (notifBtn && notifPanel) {
      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifPanel.classList.toggle('show');
      });

      document.addEventListener('click', (e) => {
        if (!notifPanel.contains(e.target) && !notifBtn.contains(e.target)) {
          notifPanel.classList.remove('show');
        }
      });
    }

    // Mark all notifications read
    const markReadBtn = document.getElementById('btnMarkNotificationsRead');
    if (markReadBtn) {
      markReadBtn.addEventListener('click', () => {
        document.querySelectorAll('.notification-item.unread').forEach(item => {
          item.classList.remove('unread');
        });
        const badge = document.getElementById('unreadNotifCount');
        if (badge) badge.style.display = 'none';
        this.showNotification('All notifications marked as read', 'info');
      });
    }
  },

  initTelemetryTicker() {
    const latencyEl = document.getElementById('telemetryLatency');
    const timeEl = document.getElementById('telemetryClock');

    setInterval(() => {
      // Fluctuate latency slightly (11ms - 16ms)
      if (latencyEl) {
        const randLat = (12 + Math.random() * 3.5).toFixed(1);
        latencyEl.textContent = `${randLat}ms`;
      }
      // Update defence digital clock
      if (timeEl) {
        const now = new Date();
        timeEl.textContent = now.toTimeString().split(' ')[0] + ' IST';
      }
    }, 2000);
  },

  /* ==========================================================================
     DATA REGISTRY
     ========================================================================== */
  initDataRegistry() {
    this.renderDataRegistryTable();

    // Data Registry Drag and Drop
    const dropzone = document.getElementById('dataRegistryDropzone');
    const fileInput = document.getElementById('dataRegistryFileInput');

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
          await this.handleDatasetFileUpload(e.dataTransfer.files[0]);
        }
      });

      fileInput.addEventListener('change', async (e) => {
        if (e.target.files && e.target.files.length > 0) {
          await this.handleDatasetFileUpload(e.target.files[0]);
        }
      });
    }

    // Dataset search and filter
    const searchInput = document.getElementById('datasetSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => this.renderDataRegistryTable());
    }

    const typeFilter = document.getElementById('datasetTypeFilter');
    if (typeFilter) {
      typeFilter.addEventListener('change', () => this.renderDataRegistryTable());
    }

    const statusFilter = document.getElementById('datasetStatusFilter');
    if (statusFilter) {
      statusFilter.addEventListener('change', () => this.renderDataRegistryTable());
    }
  },

  async handleDatasetFileUpload(file) {
    const progressBox = document.getElementById('datasetHashingProgressBox');
    const progressBar = document.getElementById('datasetProgressBarFill');
    const statusText = document.getElementById('datasetHashProgressText');

    if (progressBox) progressBox.style.display = 'block';
    if (progressBar) progressBar.style.width = '35%';
    if (statusText) statusText.textContent = `Reading ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)...`;

    try {
      if (progressBar) progressBar.style.width = '70%';
      if (statusText) statusText.textContent = 'Computing 256-bit SHA-256 digest via Web Crypto API...';

      // Real SHA-256 computation
      const sha256Hex = await CryptoUtils.computeSHA256(file);

      if (progressBar) progressBar.style.width = '100%';
      if (statusText) statusText.textContent = `Calculated SHA-256: ${sha256Hex.substring(0, 16)}... Ready for notarization!`;

      // Add to MockData datasets
      const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
      const newDataset = {
        id: `DS-UPLOAD-${Math.floor(Math.random() * 9000) + 1000}`,
        fileName: file.name,
        type: file.name.endsWith('.json') ? 'Annotations' : (file.name.endsWith('.h265') || file.name.endsWith('.mp4') ? 'Video Stream' : 'Training Archive'),
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        contributor: this.currentUser.name,
        contributorClearance: this.currentUser.clearance,
        hash: sha256Hex,
        date: now,
        status: 'VERIFIED',
        records: Math.floor(Math.random() * 50000) + 1000,
        merkleRoot: '0x' + Array.from({length: 12}, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        verifiedBy: 'Client Web Crypto API'
      };

      MockData.datasets.unshift(newDataset);
      MockData.stats.totalDatasets += 1;

      // Update KPI counter
      const totalDsEl = document.getElementById('kpiTotalDatasets');
      if (totalDsEl) totalDsEl.textContent = MockData.stats.totalDatasets;

      this.renderDataRegistryTable();
      this.showNotification(`Dataset "${file.name}" cryptographically sealed with SHA-256!`, 'success');

      setTimeout(() => {
        if (progressBox) progressBox.style.display = 'none';
        if (progressBar) progressBar.style.width = '0%';
      }, 2500);

    } catch (err) {
      console.error(err);
      if (statusText) statusText.textContent = 'Error computing SHA-256 checksum';
      this.showNotification('Hashing failed', 'alert');
    }
  },

  renderDataRegistryTable() {
    const tableBody = document.getElementById('dataRegistryTableBody');
    if (!tableBody) return;

    const query = (document.getElementById('datasetSearchInput')?.value || '').toLowerCase().trim();
    const type = document.getElementById('datasetTypeFilter')?.value || 'ALL';
    const status = document.getElementById('datasetStatusFilter')?.value || 'ALL';

    const filtered = MockData.datasets.filter(ds => {
      const matchesSearch = ds.fileName.toLowerCase().includes(query) ||
                            ds.contributor.toLowerCase().includes(query) ||
                            ds.hash.toLowerCase().includes(query) ||
                            ds.id.toLowerCase().includes(query);

      const matchesType = (type === 'ALL') || ds.type.toLowerCase().includes(type.toLowerCase());
      const matchesStatus = (status === 'ALL') || (ds.status === status);

      return matchesSearch && matchesType && matchesStatus;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center py-4 text-muted">
            <i class="fas fa-database me-2"></i> No datasets found matching criteria.
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered.map(ds => {
      let badgeClass = 'verified';
      let badgeIcon = 'fa-check';
      if (ds.status === 'TAMPER DETECTED') {
        badgeClass = 'tampered';
        badgeIcon = 'fa-triangle-exclamation';
      } else if (ds.status === 'PENDING') {
        badgeClass = 'pending';
        badgeIcon = 'fa-clock';
      }

      return `
        <tr>
          <td>
            <div class="d-flex align-items-center gap-2">
              <div class="user-avatar-hex" style="width: 28px; height: 28px; font-size: 0.75rem; background: #0f172a; border-color: var(--border-subtle);">
                <i class="fas fa-file-shield text-info"></i>
              </div>
              <div>
                <div class="fw-bold text-light">${ds.fileName}</div>
                <div style="font-size: 0.72rem; color: var(--text-muted); font-family: var(--font-mono);">${ds.id} (${ds.size || 'N/A'})</div>
              </div>
            </div>
          </td>
          <td><span class="cyber-badge purple">${ds.type}</span></td>
          <td>
            <div>${ds.contributor}</div>
            <div style="font-size: 0.7rem; color: var(--text-dim);">${ds.contributorClearance}</div>
          </td>
          <td>
            <div class="hash-pill" onclick="CryptoUtils.copyToClipboard('${ds.hash}', 'Dataset Hash')">
              <span class="hash-text">${CryptoUtils.formatHash(ds.hash, 8, 6)}</span>
              <i class="far fa-copy"></i>
            </div>
          </td>
          <td>
            <span style="font-family: var(--font-mono); font-size: 0.76rem; color: var(--text-muted);">${ds.date}</span>
          </td>
          <td>
            <span class="cyber-badge ${badgeClass}"><i class="fas ${badgeIcon}"></i> ${ds.status}</span>
          </td>
          <td class="text-end">
            <button class="btn-cyber-action" onclick="App.inspectDatasetProof('${ds.id}')" title="Inspect Merkle Proof">
              <i class="fas fa-shield"></i> Proof
            </button>
          </td>
        </tr>
      `;
    }).join('');
  },

  inspectDatasetProof(datasetId) {
    const ds = MockData.datasets.find(d => d.id === datasetId);
    if (!ds) return;

    const modalBody = document.getElementById('datasetProofModalBody');
    if (modalBody) {
      modalBody.innerHTML = `
        <div class="mb-3">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="cyber-badge verified"><i class="fas fa-check-double"></i> CRYPTOGRAPHIC MERKLE RECORD</span>
            <span class="text-info font-monospace">${ds.id}</span>
          </div>
          <h4 style="color: var(--cyan-core); font-family: var(--font-tech);">${ds.fileName}</h4>
        </div>

        <div class="bg-dark p-3 rounded mb-3 border border-secondary" style="font-family: var(--font-mono); font-size: 0.8rem;">
          <div class="mb-2"><strong>Full SHA-256:</strong> <span class="text-light" style="word-break: break-all;">${ds.hash}</span></div>
          <div class="mb-2"><strong>Merkle Tree Root:</strong> <span class="text-info">${ds.merkleRoot}</span></div>
          <div class="mb-2"><strong>Authorized Contributor:</strong> <span class="text-light">${ds.contributor}</span></div>
          <div class="mb-2"><strong>Clearance Classification:</strong> <span class="text-warning">${ds.contributorClearance}</span></div>
          <div class="mb-2"><strong>Records Indexed:</strong> <span class="text-light">${ds.records?.toLocaleString() || 'N/A'} entries</span></div>
          <div><strong>Verification Authority:</strong> <span class="text-success">${ds.verifiedBy}</span></div>
        </div>

        <div class="d-flex gap-2">
          <button class="btn-cyber btn-cyber-primary w-100" onclick="IntegrityEngine.setOriginalHash('${ds.hash}', '${ds.fileName}'); App.switchView('integrity-verification'); App.closeModal('datasetProofModal');">
            <i class="fas fa-vial-circle-check"></i> Send to Integrity Comparator
          </button>
        </div>
      `;
    }

    this.openModal('datasetProofModal');
  },

  /* ==========================================================================
     MODEL REGISTRY
     ========================================================================== */
  initModelRegistry() {
    this.renderModelRegistryCards();

    // Model search and architecture filters
    const searchInput = document.getElementById('modelSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => this.renderModelRegistryCards());
    }

    const statusFilter = document.getElementById('modelStatusFilter');
    if (statusFilter) {
      statusFilter.addEventListener('change', () => this.renderModelRegistryCards());
    }

    // "Register New Model" Form
    const modelForm = document.getElementById('registerModelForm');
    if (modelForm) {
      modelForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('regModelName').value;
        const version = document.getElementById('regModelVersion').value || 'v1.0.0';
        const arch = document.getElementById('regModelArch').value || 'YOLOv8-Custom';
        const params = document.getElementById('regModelParams').value || '32.0M';
        const hash = document.getElementById('regModelHash').value || 
          Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join('');

        const newModel = {
          id: `MDL-NEW-${Math.floor(Math.random() * 900) + 100}`,
          name: name,
          version: version,
          architecture: arch,
          parameters: params,
          contributor: this.currentUser.name,
          hash: hash,
          date: new Date().toISOString().replace('T', ' ').substring(0, 19),
          status: 'ACTIVE_VERIFIED',
          accuracy: '95.2% mAP50',
          inferenceLatency: '12ms',
          framework: 'PyTorch / ONNX'
        };

        MockData.models.unshift(newModel);
        MockData.stats.verifiedModels += 1;

        const verifiedModelsEl = document.getElementById('kpiVerifiedModels');
        if (verifiedModelsEl) verifiedModelsEl.textContent = MockData.stats.verifiedModels;

        this.renderModelRegistryCards();
        this.closeModal('registerModelModal');
        this.showNotification(`Model "${name}" successfully registered & sealed on Ledger!`, 'success');
      });
    }
  },

  renderModelRegistryCards() {
    const container = document.getElementById('modelRegistryGrid');
    if (!container) return;

    const query = (document.getElementById('modelSearchInput')?.value || '').toLowerCase().trim();
    const status = document.getElementById('modelStatusFilter')?.value || 'ALL';

    const filtered = MockData.models.filter(m => {
      const matchesSearch = m.name.toLowerCase().includes(query) ||
                            m.architecture.toLowerCase().includes(query) ||
                            m.contributor.toLowerCase().includes(query) ||
                            m.hash.toLowerCase().includes(query);

      const matchesStatus = (status === 'ALL') || (m.status === status);
      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="col-12 text-center py-5 text-muted">
          <i class="fas fa-brain fa-2x mb-3 d-block"></i> No models matching filter criteria.
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(m => {
      const isVerified = m.status === 'ACTIVE_VERIFIED';
      const badgeClass = isVerified ? 'verified' : (m.status === 'QUARANTINED' ? 'tampered' : 'pending');
      const badgeIcon = isVerified ? 'fa-shield-check' : (m.status === 'QUARANTINED' ? 'fa-biohazard' : 'fa-clock');

      return `
        <div class="col-lg-4 col-md-6 mb-4">
          <div class="cyber-card h-100 d-flex flex-column justify-content-between">
            <div class="cyber-card-header">
              <div class="cyber-card-title">
                <i class="fas fa-microchip"></i>
                <span>${m.name}</span>
              </div>
              <span class="cyber-badge purple">${m.version}</span>
            </div>
            <div class="cyber-card-body flex-grow-1">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="cyber-badge ${badgeClass}"><i class="fas ${badgeIcon}"></i> ${m.status}</span>
                <span class="text-muted" style="font-family: var(--font-mono); font-size: 0.75rem;">${m.parameters}</span>
              </div>

              <div class="mb-2" style="font-size: 0.78rem;">
                <span class="text-muted">Architecture:</span>
                <span class="text-light fw-bold">${m.architecture}</span>
              </div>

              <div class="mb-2" style="font-size: 0.78rem;">
                <span class="text-muted">Contributor:</span>
                <span class="text-info">${m.contributor}</span>
              </div>

              <div class="mb-3" style="font-size: 0.78rem;">
                <span class="text-muted">Accuracy / Latency:</span>
                <span class="text-success">${m.accuracy} (${m.inferenceLatency})</span>
              </div>

              <div class="mb-2">
                <span class="text-muted d-block mb-1" style="font-size: 0.74rem;">Weights SHA-256 Checksum:</span>
                <div class="hash-pill w-100" onclick="CryptoUtils.copyToClipboard('${m.hash}', 'Model Weights Hash')">
                  <span class="hash-text">${CryptoUtils.formatHash(m.hash, 10, 8)}</span>
                  <i class="far fa-copy ms-auto"></i>
                </div>
              </div>
            </div>
            <div class="p-3 border-top border-secondary d-flex gap-2 justify-content-between">
              <button class="btn-cyber btn-cyber-secondary btn-cyber-sm flex-grow-1" onclick="App.inspectModelDetails('${m.id}')">
                <i class="fas fa-circle-info"></i> Details
              </button>
              <button class="btn-cyber btn-cyber-primary btn-cyber-sm flex-grow-1" onclick="App.testModelInference('${m.id}')">
                <i class="fas fa-crosshairs"></i> Verify Inference
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  inspectModelDetails(modelId) {
    const m = MockData.models.find(mod => mod.id === modelId);
    if (!m) return;

    const modalBody = document.getElementById('modelDetailsModalBody');
    if (modalBody) {
      modalBody.innerHTML = `
        <div class="mb-3">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="cyber-badge purple"><i class="fas fa-brain"></i> MODEL CHECKSUM RECEIPT</span>
            <span class="text-muted font-monospace">${m.id}</span>
          </div>
          <h4 style="color: var(--cyan-core); font-family: var(--font-tech);">${m.name} (${m.version})</h4>
        </div>

        <div class="bg-dark p-3 rounded mb-3 border border-secondary" style="font-family: var(--font-mono); font-size: 0.8rem;">
          <div class="mb-2"><strong>Full Weights Hash:</strong> <span class="text-info" style="word-break: break-all;">${m.hash}</span></div>
          <div class="mb-2"><strong>Architecture Backbone:</strong> <span class="text-light">${m.architecture}</span></div>
          <div class="mb-2"><strong>Parameters:</strong> <span class="text-light">${m.parameters} float16</span></div>
          <div class="mb-2"><strong>Target Accuracy:</strong> <span class="text-success">${m.accuracy}</span></div>
          <div class="mb-2"><strong>Target Latency:</strong> <span class="text-light">${m.inferenceLatency}</span></div>
          <div class="mb-2"><strong>Registered By:</strong> <span class="text-light">${m.contributor}</span></div>
          <div><strong>Registration Date:</strong> <span class="text-muted">${m.date}</span></div>
        </div>

        <div class="p-2 border rounded mb-3" style="background: rgba(16, 185, 129, 0.05); border-color: rgba(16, 185, 129, 0.3) !important;">
          <div style="font-size: 0.78rem; color: #a7f3d0;">
            <i class="fas fa-shield-halved text-success me-1"></i>
            Weights integrity notarized with zero bit-rot. Automated periodic audit running every 6 hours across defence cluster.
          </div>
        </div>
      `;
    }

    this.openModal('modelDetailsModal');
  },

  testModelInference(modelId) {
    const modelSelect = document.getElementById('inferenceModelSelect');
    if (modelSelect) {
      modelSelect.value = modelId;
    }
    this.switchView('inference-verification');
    if (window.InferenceStudio) {
      InferenceStudio.activeModelId = modelId;
      InferenceStudio.runInferenceVerification();
    }
  },

  /* ==========================================================================
     CONTRIBUTORS
     ========================================================================== */
  initContributors() {
    this.renderContributors();

    // Clearance filter buttons
    document.querySelectorAll('[data-contributor-filter]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('[data-contributor-filter]').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        const filter = e.currentTarget.getAttribute('data-contributor-filter');
        this.renderContributors(filter);
      });
    });
  },

  renderContributors(filter = 'ALL') {
    const container = document.getElementById('contributorsGrid');
    if (!container) return;

    const filtered = MockData.contributors.filter(c => {
      if (filter === 'ALL') return true;
      if (filter === 'LVL5') return c.clearanceLevel === 5;
      if (filter === 'LVL4') return c.clearanceLevel === 4;
      if (filter === 'LVL3') return c.clearanceLevel === 3;
      return true;
    });

    container.innerHTML = filtered.map(c => {
      const isUnderAudit = c.status === 'UNDER_AUDIT';
      const statusBadge = isUnderAudit
        ? '<span class="cyber-badge tampered"><i class="fas fa-magnifying-glass-chart"></i> UNDER AUDIT</span>'
        : '<span class="cyber-badge verified"><i class="fas fa-circle-check"></i> VERIFIED ENTITY</span>';

      return `
        <div class="contributor-card">
          <div class="contributor-header">
            <div class="contributor-avatar">
              <i class="fas fa-building-shield"></i>
            </div>
            <div>
              <div class="contributor-title">${c.name}</div>
              <div class="contributor-org">${c.organization}</div>
            </div>
          </div>

          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="cyber-badge purple"><i class="fas fa-id-card"></i> ${c.clearance}</span>
            ${statusBadge}
          </div>

          <div class="mb-3">
            <div class="d-flex justify-content-between mb-1" style="font-size: 0.78rem;">
              <span class="text-muted">Integrity Reputation Score:</span>
              <span class="fw-bold ${c.reputationScore > 95 ? 'text-success' : 'text-warning'}">${c.reputationScore}%</span>
            </div>
            <div class="progress-bar-cyber" style="margin: 0;">
              <div class="progress-bar-fill" style="width: ${c.reputationScore}%; ${c.reputationScore < 95 ? 'background: var(--amber-warning);' : ''}"></div>
            </div>
          </div>

          <div class="d-grid gap-2 mb-3" style="grid-template-columns: 1fr 1fr 1fr; text-align: center; background: rgba(5,8,17,0.6); padding: 8px; border-radius: 6px;">
            <div>
              <div style="font-family: var(--font-display); font-size: 1.1rem; color: var(--text-bright);">${c.datasetsContributed}</div>
              <div style="font-size: 0.68rem; color: var(--text-muted); text-transform: uppercase;">Datasets</div>
            </div>
            <div>
              <div style="font-family: var(--font-display); font-size: 1.1rem; color: var(--cyan-core);">${c.modelsVerified}</div>
              <div style="font-size: 0.68rem; color: var(--text-muted); text-transform: uppercase;">Models</div>
            </div>
            <div>
              <div style="font-family: var(--font-display); font-size: 1.1rem; color: var(--emerald-verified);">${(c.totalInferencesValidated / 1000).toFixed(1)}k</div>
              <div style="font-size: 0.68rem; color: var(--text-muted); text-transform: uppercase;">Inferences</div>
            </div>
          </div>

          <div>
            <span class="text-muted d-block mb-1" style="font-size: 0.72rem;">Node Public Key Fingerprint:</span>
            <div class="hash-pill w-100" onclick="CryptoUtils.copyToClipboard('${c.publicKey}', 'Public Key')">
              <span class="hash-text">${CryptoUtils.formatHash(c.publicKey, 10, 8)}</span>
              <i class="far fa-copy ms-auto"></i>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  /* ==========================================================================
     AUDIT HISTORY
     ========================================================================== */
  initAuditHistory() {
    this.renderAuditHistoryTable();

    const searchInput = document.getElementById('auditSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => this.renderAuditHistoryTable());
    }

    const severityFilter = document.getElementById('auditSeverityFilter');
    if (severityFilter) {
      severityFilter.addEventListener('change', () => this.renderAuditHistoryTable());
    }

    // Export Buttons
    const exportJsonBtn = document.getElementById('btnExportAuditJson');
    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', () => this.exportAuditLogs('json'));
    }

    const exportCsvBtn = document.getElementById('btnExportAuditCsv');
    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', () => this.exportAuditLogs('csv'));
    }
  },

  renderAuditHistoryTable() {
    const tableBody = document.getElementById('auditHistoryTableBody');
    if (!tableBody) return;

    const query = (document.getElementById('auditSearchInput')?.value || '').toLowerCase().trim();
    const severity = document.getElementById('auditSeverityFilter')?.value || 'ALL';

    const filtered = MockData.auditLogs.filter(log => {
      const matchesSearch = log.eventType.toLowerCase().includes(query) ||
                            log.actor.toLowerCase().includes(query) ||
                            log.target.toLowerCase().includes(query) ||
                            log.details.toLowerCase().includes(query) ||
                            log.id.toLowerCase().includes(query);

      const matchesSeverity = (severity === 'ALL') || (log.severity === severity);
      return matchesSearch && matchesSeverity;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center py-4 text-muted">
            <i class="fas fa-list-check me-2"></i> No security audit events matching query.
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered.map(log => {
      let sevBadge = '<span class="cyber-badge info">INFO</span>';
      if (log.severity === 'CRITICAL') {
        sevBadge = '<span class="cyber-badge tampered"><i class="fas fa-triangle-exclamation"></i> CRITICAL</span>';
      } else if (log.severity === 'WARNING') {
        sevBadge = '<span class="cyber-badge pending"><i class="fas fa-circle-exclamation"></i> WARNING</span>';
      } else if (log.severity === 'SUCCESS') {
        sevBadge = '<span class="cyber-badge verified"><i class="fas fa-circle-check"></i> SECURE</span>';
      }

      return `
        <tr>
          <td style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); white-space: nowrap;">
            ${log.timestamp}
          </td>
          <td>${sevBadge}</td>
          <td>
            <div class="fw-bold text-light">${log.eventType}</div>
            <div style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--cyan-core);">${log.eventCode}</div>
          </td>
          <td style="font-size: 0.8rem; color: var(--text-main);">
            <div>${log.actor}</div>
            <div style="font-size: 0.72rem; color: var(--text-muted);">Target: <strong>${log.target}</strong></div>
          </td>
          <td style="font-size: 0.78rem; color: var(--text-main); max-width: 320px;">
            ${log.details}
          </td>
          <td>
            <div class="hash-pill" onclick="CryptoUtils.copyToClipboard('${log.txHash}', 'Audit Proof Tx')">
              <span class="hash-text">${CryptoUtils.formatHash(log.txHash, 6, 4)}</span>
              <i class="far fa-copy"></i>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  },

  exportAuditLogs(format) {
    let blob, filename;
    if (format === 'json') {
      const dataStr = JSON.stringify(MockData.auditLogs, null, 2);
      blob = new Blob([dataStr], { type: 'application/json' });
      filename = `CV_IntegrityGuard_Audit_${new Date().toISOString().substring(0,10)}.json`;
    } else {
      const headers = ['ID', 'Timestamp', 'Severity', 'EventType', 'Actor', 'Target', 'Details', 'TxHash'];
      const rows = MockData.auditLogs.map(l => [
        l.id, l.timestamp, l.severity, l.eventType, `"${l.actor}"`, `"${l.target}"`, `"${l.details.replace(/"/g, '""')}"`, l.txHash
      ]);
      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      filename = `CV_IntegrityGuard_Audit_${new Date().toISOString().substring(0,10)}.csv`;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    this.showNotification(`Exported defence audit logs as ${format.toUpperCase()}`, 'info');
  },

  /* ==========================================================================
     MODALS & NOTIFICATIONS
     ========================================================================== */
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('show');
  },

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('show');
  },

  showNotification(message, type = 'info') {
    const container = document.getElementById('cyberToastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `notification-item ${type === 'alert' ? 'unread' : ''}`;
    toast.style.cssText = `
      background: #090e1a;
      border: 1px solid ${type === 'alert' ? 'var(--crimson-tampered)' : (type === 'success' ? 'var(--emerald-verified)' : 'var(--cyan-core)')};
      border-radius: 8px;
      padding: 10px 14px;
      margin-bottom: 8px;
      box-shadow: 0 4px 18px rgba(0,0,0,0.5);
      animation: slideDown 0.2s ease;
      display: flex;
      align-items: center;
      gap: 10px;
      max-width: 380px;
    `;

    let icon = '<i class="fas fa-circle-info text-info"></i>';
    if (type === 'alert') icon = '<i class="fas fa-triangle-exclamation text-danger"></i>';
    if (type === 'success') icon = '<i class="fas fa-circle-check text-success"></i>';

    toast.innerHTML = `
      ${icon}
      <div style="flex:1; font-size: 0.8rem; color: #fff;">${message}</div>
      <button style="background:none; border:none; color:#64748b; cursor:pointer;" onclick="this.parentElement.remove()">&times;</button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentElement) toast.remove();
    }, 4500);
  }
};

window.App = App;

// Bootstrap on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
