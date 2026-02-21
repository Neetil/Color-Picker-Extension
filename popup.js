// Get DOM elements
const colorPicker = document.getElementById('colorPicker');
const colorPreview = document.getElementById('colorPreview');
const hexCode = document.getElementById('hexCode');
const rgbCode = document.getElementById('rgbCode');
const hslCode = document.getElementById('hslCode');
const copyHexBtn = document.getElementById('copyHexBtn');
const copyRgbBtn = document.getElementById('copyRgbBtn');
const copyHslBtn = document.getElementById('copyHslBtn');
const eyedropperBtn = document.getElementById('eyedropperBtn');
const toast = document.getElementById('toast');

// Convert hex to RGB
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

// Convert RGB to HSL
function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

// Update color display
function updateColor(hex) {
  // Ensure hex starts with #
  if (!hex.startsWith('#')) {
    hex = '#' + hex;
  }

  // Update color picker value
  colorPicker.value = hex;
  
  // Update preview
  colorPreview.style.background = hex;
  
  // Update HEX code
  hexCode.textContent = hex.toUpperCase();
  
  // Convert and update RGB
  const rgb = hexToRgb(hex);
  if (rgb) {
    rgbCode.value = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    
    // Convert and update HSL
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    hslCode.value = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
  }
}

// Copy to clipboard
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied to clipboard!');
  } catch (err) {
    console.error('Failed to copy:', err);
    showToast('Failed to copy');
  }
}

// Show toast notification
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

// Color picker change event
colorPicker.addEventListener('input', (e) => {
  updateColor(e.target.value);
  chrome.storage.local.set({ lastColor: e.target.value });
});

// Copy button events
copyHexBtn.addEventListener('click', () => {
  copyToClipboard(hexCode.textContent);
});

copyRgbBtn.addEventListener('click', () => {
  copyToClipboard(rgbCode.value);
});

copyHslBtn.addEventListener('click', () => {
  copyToClipboard(hslCode.value);
});

// EyeDropper functionality
eyedropperBtn.addEventListener('click', async () => {
  // Check if EyeDropper API is supported
  if (!window.EyeDropper) {
    showToast('EyeDropper not supported in this browser');
    return;
  }

  try {
    eyedropperBtn.disabled = true;
    eyedropperBtn.textContent = 'Picking...';
    
    const eyeDropper = new EyeDropper();
    const result = await eyeDropper.open();
    
    if (result && result.sRGBHex) {
      updateColor(result.sRGBHex);
      chrome.storage.local.set({ lastColor: result.sRGBHex });
      showToast('Color picked!');
    }
  } catch (err) {
    // User canceled the eyedropper
    if (err.name !== 'AbortError') {
      console.error('EyeDropper error:', err);
      showToast('Failed to pick color');
    }
  } finally {
    eyedropperBtn.disabled = false;
    eyedropperBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M2 22l10-10"></path>
        <path d="M16 2l4 4-10 10-4-4 10-10z"></path>
      </svg>
      Pick from Page
    `;
  }
});

// Initialize with stored color or default
chrome.storage.local.get(['lastColor'], (result) => {
  if (result.lastColor) {
    updateColor(result.lastColor);
  } else {
    updateColor('#000000');
  }
});


