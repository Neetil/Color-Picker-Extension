# Color Picker Browser Extension

A beautiful and intuitive color picker extension for Chrome, Brave, and other Chromium-based browsers. Pick colors from web pages, customize colors, and copy color codes in multiple formats (HEX, RGB, HSL).

## Features

- 🎨 **Visual Color Picker** - Intuitive color selection interface
- 👁️ **EyeDropper Tool** - Pick colors directly from web pages (Chrome/Brave)
- 📋 **Multiple Formats** - View and copy colors in HEX, RGB, and HSL formats
- 🚀 **Copy to Clipboard** - One-click copy for any color format
- 💾 **Color Memory** - Remembers your last selected color
- 🎯 **Modern UI** - Beautiful, clean interface with smooth animations

## Installation

### Method 1: Load Unpacked Extension (For Development/Personal Use)

1. **Download or Clone this Repository**
   ```bash
   git clone <your-repo-url>
   cd "Color Picker"
   ```

2. **Generate Icons** (First time only)
   - Open `generate-icons.html` in your browser
   - Right-click each icon and save them to the `icons` folder:
     - `icon16.png`
     - `icon32.png`
     - `icon48.png`
     - `icon128.png`

3. **Load Extension in Chrome/Brave**
   - Open Chrome or Brave browser
   - Navigate to `chrome://extensions/` (or `brave://extensions/`)
   - Enable **Developer mode** (toggle in the top-right corner)
   - Click **Load unpacked**
   - Select the extension folder (the folder containing `manifest.json`)
   - The extension should now appear in your extensions list!

4. **Pin the Extension** (Optional)
   - Click the puzzle piece icon (🧩) in the browser toolbar
   - Find "Color Picker" and click the pin icon to keep it in your toolbar

### Method 2: Package and Share (For Distribution)

1. **Prepare the Extension**
   - Ensure all icons are in the `icons` folder
   - Test the extension works correctly

2. **Package the Extension**
   - Go to `chrome://extensions/`
   - Click **Pack extension**
   - Select the extension folder
   - The browser will create a `.crx` file and a `.pem` key file
   - **Important**: Keep the `.pem` file safe for future updates!

3. **Share the Extension**
   - You can share the `.crx` file with others
   - They can drag and drop it onto the `chrome://extensions/` page to install
   - Or distribute via Chrome Web Store (requires developer account and review)

## Usage

1. **Click the Extension Icon** in your browser toolbar
2. **Select a Color** using the color picker
3. **Pick from Page** - Click "Pick from Page" to use the EyeDropper tool and select a color from any webpage
4. **Copy Color Codes** - Click the copy icon next to any color format (HEX, RGB, HSL) to copy it to your clipboard
5. **View All Formats** - The extension automatically shows HEX, RGB, and HSL values for any selected color

## Browser Compatibility

- ✅ Chrome 95+ (Manifest V3)
- ✅ Brave (all versions)
- ✅ Edge 95+ (Chromium-based)
- ✅ Other Chromium-based browsers
- ⚠️ EyeDropper API requires Chrome 95+ or Brave (may not work in older browsers)

## File Structure

```
Color Picker/
├── manifest.json          # Extension configuration
├── popup.html            # Main popup interface
├── popup.js              # Extension functionality
├── styles.css            # Styling
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
├── generate-icons.html   # Icon generator tool
└── README.md            # This file
```

## Development

### Making Changes

1. Edit the files (`popup.html`, `popup.js`, `styles.css`, etc.)
2. Go to `chrome://extensions/`
3. Click the refresh icon on the Color Picker extension card
4. Test your changes by clicking the extension icon

### Customization

- **Colors**: Edit the gradient colors in `styles.css` (search for `#667eea` and `#764ba2`)
- **Default Color**: Change the initial color in `popup.js` (last line: `updateColor('#000000')`)
- **Permissions**: Modify `manifest.json` if you need additional permissions

## Sharing with Others

### Option 1: Direct Sharing
- Share the entire folder as a ZIP file
- Recipients follow "Method 1" installation steps above

### Option 2: Chrome Web Store (Recommended for Public Distribution)
1. Create a Chrome Web Store developer account ($5 one-time fee)
2. Zip the extension folder (excluding `generate-icons.html` and `README.md` if desired)
3. Go to Chrome Web Store Developer Dashboard
4. Upload the ZIP file
5. Fill out store listing (description, screenshots, etc.)
6. Submit for review
7. Once approved, anyone can install from the Chrome Web Store

### Option 3: GitHub Releases
- Upload the extension folder or ZIP to GitHub
- Create releases with download links
- Users can download and install via "Method 1"

## Privacy

This extension:
- ✅ Does not collect any data
- ✅ Does not send information to external servers
- ✅ Only uses local browser storage to remember your last color
- ✅ Requires minimal permissions (only `activeTab` for EyeDropper functionality)

## License

Feel free to use, modify, and distribute this extension as you wish!

## Troubleshooting

**Extension not loading?**
- Make sure all files are in the correct locations
- Check that `manifest.json` is valid JSON
- Ensure icons folder exists and contains all icon files

**EyeDropper not working?**
- Make sure you're using Chrome 95+ or Brave
- The EyeDropper API requires a user gesture (clicking the button)
- Some websites may block the EyeDropper API

**Icons not showing?**
- Generate icons using `generate-icons.html`
- Ensure icons are named exactly: `icon16.png`, `icon32.png`, `icon48.png`, `icon128.png`
- Check that icons are in the `icons` folder

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements!

---

Made with ❤️ for web developers and designers

