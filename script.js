// ===== Global State =====
let currentTheme = 'light';
let currentSettings = {
    font: 'noto-serif',
    fontSize: 18,
    lineHeight: 1.8,
    letterSpacing: 0.05,
    paragraphSpacing: 1.5,
    maxWidth: '800'
};

// ===== PDF.js Configuration =====
if (typeof pdfjsLib !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

// ===== DOM Elements =====
const uploadSection = document.getElementById('uploadSection');
const readerSection = document.getElementById('readerSection');
const uploadZone = document.getElementById('uploadZone');
const fileInput = document.getElementById('fileInput');
const selectFileBtn = document.getElementById('selectFileBtn');
const textContent = document.getElementById('textContent');
const fileName = document.getElementById('fileName');
const backBtn = document.getElementById('backBtn');
const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const downloadBtn = document.getElementById('downloadBtn');

// Theme buttons
const themeBtns = document.querySelectorAll('.theme-btn');

// Settings controls
const fontSelect = document.getElementById('fontSelect');
const fontSizeSlider = document.getElementById('fontSizeSlider');
const fontSizeValue = document.getElementById('fontSizeValue');
const lineHeightSlider = document.getElementById('lineHeightSlider');
const lineHeightValue = document.getElementById('lineHeightValue');
const letterSpacingSlider = document.getElementById('letterSpacingSlider');
const letterSpacingValue = document.getElementById('letterSpacingValue');
const paragraphSpacingSlider = document.getElementById('paragraphSpacingSlider');
const paragraphSpacingValue = document.getElementById('paragraphSpacingValue');
const widthSelect = document.getElementById('widthSelect');

// ===== Event Listeners =====

// Upload Zone - Click
selectFileBtn.addEventListener('click', () => {
    fileInput.click();
});

uploadZone.addEventListener('click', (e) => {
    if (e.target !== selectFileBtn && !selectFileBtn.contains(e.target)) {
        fileInput.click();
    }
});

// Upload Zone - Drag & Drop
uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('drag-over');
});

uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('drag-over');
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('drag-over');

    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

// File Input Change
fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFile(e.target.files[0]);
    }
});

// Navigation
backBtn.addEventListener('click', () => {
    readerSection.classList.add('hidden');
    uploadSection.classList.remove('hidden');
    textContent.innerHTML = '';
    fileInput.value = '';
});

// Settings Toggle
settingsBtn.addEventListener('click', () => {
    settingsPanel.classList.toggle('hidden');
});

// Download
downloadBtn.addEventListener('click', () => {
    const text = textContent.innerText;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName.textContent || 'document.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Theme Selection
themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        setTheme(theme);

        // Update active state
        themeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Font Selection
fontSelect.addEventListener('change', (e) => {
    currentSettings.font = e.target.value;
    applySettings();
});

// Font Size
fontSizeSlider.addEventListener('input', (e) => {
    currentSettings.fontSize = parseInt(e.target.value);
    fontSizeValue.textContent = `${currentSettings.fontSize}px`;
    applySettings();
});

// Line Height
lineHeightSlider.addEventListener('input', (e) => {
    currentSettings.lineHeight = parseFloat(e.target.value);
    lineHeightValue.textContent = currentSettings.lineHeight.toFixed(1);
    applySettings();
});

// Letter Spacing
letterSpacingSlider.addEventListener('input', (e) => {
    currentSettings.letterSpacing = parseFloat(e.target.value);
    letterSpacingValue.textContent = `${currentSettings.letterSpacing.toFixed(2)}em`;
    applySettings();
});

// Paragraph Spacing
paragraphSpacingSlider.addEventListener('input', (e) => {
    currentSettings.paragraphSpacing = parseFloat(e.target.value);
    paragraphSpacingValue.textContent = `${currentSettings.paragraphSpacing.toFixed(1)}em`;
    applySettings();
});

// Max Width
widthSelect.addEventListener('change', (e) => {
    currentSettings.maxWidth = e.target.value;
    applySettings();
});

// ===== File Handling =====
async function handleFile(file) {
    const fileExtension = file.name.split('.').pop().toLowerCase();
    fileName.textContent = file.name;

    try {
        let text = '';

        if (fileExtension === 'txt' || fileExtension === 'md') {
            text = await readTextFile(file);
        } else if (fileExtension === 'pdf') {
            text = await readPDFFile(file);
        } else {
            alert('対応していないファイル形式です。.txt、.md、または.pdfファイルを選択してください。');
            return;
        }

        displayText(text);

        // Switch to reader view
        uploadSection.classList.add('hidden');
        readerSection.classList.remove('hidden');
    } catch (error) {
        console.error('Error reading file:', error);
        alert('ファイルの読み込み中にエラーが発生しました。');
    }
}

function readTextFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(e);
        reader.readAsText(file, 'UTF-8');
    });
}

async function readPDFFile(file) {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + '\n\n';
        }

        return fullText;
    } catch (error) {
        console.error('Error reading PDF:', error);
        throw new Error('PDFの読み込みに失敗しました。');
    }
}

function displayText(text) {
    // Clean up text and normalize line endings
    text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

    // Split by empty lines (2+ newlines) to get paragraphs
    const blocks = text.split(/\n\s*\n/);

    let html = '';
    blocks.forEach(block => {
        block = block.trim();
        if (!block) return;

        // Split block into lines
        const lines = block.split('\n').map(line => line.trim()).filter(line => line);

        if (lines.length === 0) return;

        // Check if it's a heading (short text without sentence-ending punctuation)
        const firstLine = lines[0];
        const isShortText = firstLine.length < 100;
        const hasNoPeriod = !firstLine.includes('。') && !firstLine.includes('.') &&
            !firstLine.includes('、') && !firstLine.includes(',');
        const isSingleLine = lines.length === 1;

        if (isShortText && hasNoPeriod && isSingleLine) {
            // Likely a heading
            if (firstLine.length < 30) {
                html += `<h2>${escapeHtml(firstLine)}</h2>`;
            } else {
                html += `<h3>${escapeHtml(firstLine)}</h3>`;
            }
        } else {
            // Regular paragraph - preserve line breaks within the paragraph
            const paragraphContent = lines.map(line => escapeHtml(line)).join('<br>');
            html += `<p>${paragraphContent}</p>`;
        }
    });

    // If no content was generated, try simpler approach
    if (!html) {
        // Just split by newlines and wrap each line in <p>
        const lines = text.split('\n').map(line => line.trim()).filter(line => line);
        lines.forEach(line => {
            html += `<p>${escapeHtml(line)}</p>`;
        });
    }

    textContent.innerHTML = html || '<p>テキストが読み込まれました。</p>';
    applySettings();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== Theme & Settings =====
function setTheme(theme) {
    currentTheme = theme;
    readerSection.setAttribute('data-theme', theme);
}

function applySettings() {
    // Font Family
    const fontFamilies = {
        'noto-sans': "'Noto Sans JP', sans-serif",
        'noto-serif': "'Noto Serif JP', serif",
        'rounded': "'M PLUS Rounded 1c', sans-serif",
        'zen': "'Zen Kaku Gothic New', sans-serif",
        'shippori': "'Shippori Mincho', serif"
    };

    textContent.style.fontFamily = fontFamilies[currentSettings.font];
    textContent.style.fontSize = `${currentSettings.fontSize}px`;
    textContent.style.lineHeight = currentSettings.lineHeight;
    textContent.style.letterSpacing = `${currentSettings.letterSpacing}em`;
    textContent.style.maxWidth = currentSettings.maxWidth === '100%' ? '100%' : `${currentSettings.maxWidth}px`;

    // Apply paragraph spacing
    const paragraphs = textContent.querySelectorAll('p');
    paragraphs.forEach(p => {
        p.style.marginBottom = `${currentSettings.paragraphSpacing}em`;
    });
}

// ===== Keyboard Shortcuts =====
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + O: Open file
    if ((e.ctrlKey || e.metaKey) && e.key === 'o') {
        e.preventDefault();
        if (!uploadSection.classList.contains('hidden')) {
            fileInput.click();
        }
    }

    // Ctrl/Cmd + S: Download
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (!readerSection.classList.contains('hidden')) {
            downloadBtn.click();
        }
    }

    // Escape: Close settings or go back
    if (e.key === 'Escape') {
        if (!settingsPanel.classList.contains('hidden')) {
            settingsPanel.classList.add('hidden');
        } else if (!readerSection.classList.contains('hidden')) {
            backBtn.click();
        }
    }
});

// ===== Initialize =====
console.log('ReadEase initialized');
console.log('Keyboard shortcuts:');
console.log('  Ctrl/Cmd + O: ファイルを開く');
console.log('  Ctrl/Cmd + S: ダウンロード');
console.log('  Escape: 設定を閉じる / 戻る');
