/**
 * CV IntegrityGuard - Cryptographic Utilities
 * Provides real Web Crypto API SHA-256 computation in-browser,
 * hash comparison, bit-diffing, and copy-to-clipboard helpers.
 */

const CryptoUtils = {
  /**
   * Computes SHA-256 hash of an ArrayBuffer or File using browser Web Crypto API
   * @param {File|Blob|ArrayBuffer} data 
   * @returns {Promise<string>} Hexadecimal SHA-256 string
   */
  async computeSHA256(data) {
    let buffer;
    if (data instanceof File || data instanceof Blob) {
      buffer = await data.arrayBuffer();
    } else if (data instanceof ArrayBuffer) {
      buffer = data;
    } else if (typeof data === 'string') {
      const encoder = new TextEncoder();
      buffer = encoder.encode(data).buffer;
    } else {
      throw new Error('Unsupported data type for SHA-256 hashing');
    }

    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  },

  /**
   * Formats a 64-character hash for display (e.g. "a3f89b...e412")
   */
  formatHash(hash, prefix = 8, suffix = 6) {
    if (!hash || hash.length <= prefix + suffix) return hash || 'N/A';
    return `${hash.substring(0, prefix)}...${hash.substring(hash.length - suffix)}`;
  },

  /**
   * Compares two 64-character hashes and returns match info & character diffs
   */
  compareHashes(hashA, hashB) {
    if (!hashA || !hashB) {
      return { match: false, diffPercent: 0, differences: [] };
    }

    const cleanA = hashA.trim().toLowerCase();
    const cleanB = hashB.trim().toLowerCase();
    const isMatch = cleanA === cleanB;

    let matchingChars = 0;
    const differences = [];
    const maxLen = Math.max(cleanA.length, cleanB.length);

    for (let i = 0; i < maxLen; i++) {
      const charA = cleanA[i] || '';
      const charB = cleanB[i] || '';
      if (charA === charB) {
        matchingChars++;
      } else {
        differences.push({ index: i, charA, charB });
      }
    }

    const similarity = ((matchingChars / maxLen) * 100).toFixed(1);

    return {
      match: isMatch,
      similarity: parseFloat(similarity),
      diffCount: differences.length,
      differences
    };
  },

  /**
   * Generates a simulated transaction ID (0x followed by 40 hex chars)
   */
  generateTxId() {
    const chars = '0123456789abcdef';
    let tx = '0x';
    for (let i = 0; i < 40; i++) {
      tx += chars[Math.floor(Math.random() * chars.length)];
    }
    return tx;
  },

  /**
   * Copies text to clipboard and triggers a UI toast feedback
   */
  async copyToClipboard(text, label = 'Hash') {
    try {
      await navigator.clipboard.writeText(text);
      if (window.App && window.App.showNotification) {
        window.App.showNotification(`${label} copied to clipboard!`, 'info');
      } else {
        alert(`${label} copied to clipboard`);
      }
      return true;
    } catch (err) {
      console.warn('Clipboard write failed, using fallback:', err);
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      if (window.App && window.App.showNotification) {
        window.App.showNotification(`${label} copied to clipboard!`, 'info');
      }
      return true;
    }
  }
};

window.CryptoUtils = CryptoUtils;
