// inference.js – Handles file upload, server inference request, and UI update
// This script works with templates/inference.html which provides the following elements:
//   #dropzone – drag‑and‑drop area (click triggers hidden file input)
//   #fileInput – hidden <input type="file">
//   #previewContainer – container where preview img will be inserted
//   #runBtn – button to start inference
//   #spinner – processing indicator
//   #resultCard – result panel (initially hidden)
//   #modelName, #modelVersion, #timestamp, #inputHash, #outputHash, #statusBadge
//   #origImg, #annotImg – original and annotated image placeholders
//   #detectTable tbody – table body for detection rows

document.addEventListener('DOMContentLoaded', () => {
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('fileInput');
  const previewContainer = document.getElementById('previewContainer');
  const runBtn = document.getElementById('runBtn');
  const spinner = document.getElementById('spinner');
  const resultCard = document.getElementById('resultCard');

  let selectedFile = null;

  // Helper – display preview image
  const showPreview = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      previewContainer.innerHTML = '';
      const img = document.createElement('img');
      img.src = e.target.result;
      img.alt = 'Preview';
      previewContainer.appendChild(img);
    };
    reader.readAsDataURL(file);
  };

  // Drag‑and‑drop events
  dropzone.addEventListener('click', () => fileInput.click());
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    const file = e.dataTransfer.files?.[0];
    if (file && validateFile(file)) {
      selectedFile = file;
      showPreview(file);
      runBtn.disabled = false;
    }
  });

  // File input change
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file && validateFile(file)) {
      selectedFile = file;
      showPreview(file);
      runBtn.disabled = false;
    }
  });

  // Simple validation – 10 MiB max, PNG/JPG/JPEG only
  const validateFile = (file) => {
    const maxSize = 10 * 1024 * 1024; // 10 MiB
    const allowed = ['image/png', 'image/jpeg'];
    if (file.size > maxSize) {
      alert('File exceeds 10 MiB limit.');
      return false;
    }
    if (!allowed.includes(file.type)) {
      alert('Unsupported file type. Use PNG or JPG/JPEG.');
      return false;
    }
    return true;
  };

  // Run inference when button clicked
  runBtn.addEventListener('click', async () => {
    if (!selectedFile) return;
    spinner.style.display = 'block';
    runBtn.disabled = true;

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('/api/inference/upload', {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Server error');
      const data = await response.json();
      updateResultUI(data);
    } catch (err) {
      console.error(err);
      alert('Inference failed. See console for details.');
    } finally {
      spinner.style.display = 'none';
      runBtn.disabled = false;
    }
  });

  // Populate UI with server response
  const updateResultUI = (data) => {
    document.getElementById('modelName').textContent = data.model_name || '';
    document.getElementById('modelVersion').textContent = data.model_version || '';
    document.getElementById('timestamp').textContent = data.timestamp || '';
    document.getElementById('inputHash').textContent = data.input_hash || '';
    document.getElementById('outputHash').textContent = data.output_hash || '';

    const badge = document.getElementById('statusBadge');
    if (badge) {
      // Use backend verification_status field
      if (data.verification_status === 'VERIFIED') {
        badge.className = 'badge verified';
        badge.textContent = '✅ VERIFIED';
      } else {
        badge.className = 'badge tampered';
        badge.textContent = '✕ TAMPERED';
      }
    }

    const origImg = document.getElementById('origImg');
    const annotImg = document.getElementById('annotImg');
    if (origImg) origImg.src = data.original_image_url || '';
    if (annotImg) annotImg.src = data.annotated_image_url || '';

    const tbody = document.querySelector('#detectTable tbody');
    if (tbody) {
      tbody.innerHTML = '';
      (data.objects || []).forEach((det) => {
      const tr = document.createElement('tr');
      const tdObj = document.createElement('td');
      tdObj.textContent = det.name || '';
      const tdConf = document.createElement('td');
      tdConf.textContent = `${det.confidence || ''}%`;
      const tdBox = document.createElement('td');
      tdBox.textContent = `(${det.box ? det.box.join(', ') : ''})`;
      tr.appendChild(tdObj);
      tr.appendChild(tdConf);
      tr.appendChild(tdBox);
      tbody.appendChild(tr);
    });
        const tr = document.createElement('tr');
        const tdObj = document.createElement('td');
        tdObj.textContent = det.label;
        const tdConf = document.createElement('td');
        tdConf.textContent = `${det.confidence}%`;
        const tdBox = document.createElement('td');
        tdBox.textContent = `(${det.box.join(', ')})`;
        tr.appendChild(tdObj);
        tr.appendChild(tdConf);
        tr.appendChild(tdBox);
        tbody.appendChild(tr);
      });
    }
    resultCard.style.display = 'block';
  };
});
