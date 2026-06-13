# Antigravity Canvas - Interactive Drawing Studio

An interactive, high-fidelity browser-based drawing application built using the HTML5 Canvas API, React, and Tailwind CSS. The studio supports free-hand pen drawing, erasing, shapes (lines, rectangles, circles), adjustable colors and brush sizes, persistent browser storage (Local Storage) with a loadable session gallery, and high-quality PNG exports.

---

## 🚀 Key Features

*   **Responsive Vector/Raster Drawing Canvas**: Full-screen design with automatic High-DPI (Retina) screen support leveraging `window.devicePixelRatio`.
*   **Drawing Toolset**:
    *   `Pen`: Freehand sketching.
    *   `Eraser`: Precision erasing using the `destination-out` blending operation.
    *   `Line`: Real-time rubber-band style line previews.
    *   `Rectangle` & `Circle`: Bounds-based shape drawing with instant visual previews.
*   **Aesthetic Controls**: Hex color picker and brush width range slider (1px - 50px).
*   **Canvas State Controls**:
    *   `Undo`: Instantly revert the last stroke.
    *   `Clear`: Wipes the canvas clean.
*   **Local Storage Gallery**: Save drawings in one session and load them later. The gallery sidebar displays real-time thumbnails.
*   **PNG Image Export**: High-resolution PNG export with automatic browser download triggers.
*   **High Performance Resizing**: Listens to window resizing events and scales the canvas viewport without wiping the existing drawing artwork.

---

## 🛠️ Tech Stack

*   **Framework**: [React 19](https://react.dev/)
*   **Build Tool**: [Vite](https://vite.dev/)
*   **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
*   **Canvas rendering**: HTML5 2D Canvas API

---

## 🏃 Local Setup & Running Instructions

### Prerequisites
*   Node.js (v18 or higher recommended)
*   npm (v9 or higher)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run in Development Mode
Starts the local development server at `http://localhost:5173`:
```bash
npm run dev
```

### 3. Build for Production
Bundles and optimizes the assets into the `dist/` directory:
```bash
npm run build
```

### 4. Preview the Production Build
Locally preview the built code:
```bash
npm run preview
```

---

## 🔍 Core Testing Elements Reference

To support automated test suites, the application binds the following `data-testid` attributes:

| Element Description | Test Identifier |
| :--- | :--- |
| Canvas Drawing Area | `data-testid="drawing-canvas"` |
| Pen Tool Selector | `data-testid="tool-pen"` |
| Eraser Tool Selector | `data-testid="tool-eraser"` |
| Line Tool Selector | `data-testid="tool-line"` |
| Rectangle Tool Selector | `data-testid="tool-rectangle"` |
| Color Picker Input | `data-testid="color-picker"` |
| Brush Size Slider | `data-testid="brush-size-slider"` |
| Clear Canvas Button | `data-testid="clear-canvas-button"` |
| Undo Last Action Button | `data-testid="undo-button"` |
| Save Session Button | `data-testid="save-storage-button"` |
| Export PNG Button | `data-testid="export-png-button"` |
| Gallery Scroll Container | `data-testid="gallery-container"` |
| First Gallery Saved Thumbnail | `data-testid="gallery-item-0"` |

### Exposed Window Hooks
- **`window.getCanvasDataURL()`**: A globally exposed helper function that returns the base64 encoded `data:image/png` string of the current canvas state.
