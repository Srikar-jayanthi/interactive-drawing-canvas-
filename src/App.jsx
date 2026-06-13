import React, { useState, useEffect } from 'react';
import Toolbar from './components/Toolbar';
import Canvas from './components/Canvas';
import Gallery from './components/Gallery';
import './App.css';

function App() {
  const [tool, setTool] = useState('pen');
  const [color, setColor] = useState('#ffffff');
  const [brushSize, setBrushSize] = useState(5);
  const [history, setHistory] = useState([]);
  const [currentImage, setCurrentImage] = useState('');
  const [savedDrawings, setSavedDrawings] = useState([]);

  // Load saved drawings from localStorage on mount
  useEffect(() => {
    const loadSavedDrawings = () => {
      try {
        const raw = localStorage.getItem('savedDrawings');
        const parsed = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(parsed)) return [];
        // Map elements to support both plain string data URLs and objects
        return parsed.map((item) => {
          if (typeof item === 'string') return item;
          return item.dataUrl || item.data || '';
        }).filter(Boolean);
      } catch (e) {
        console.error('Failed to parse saved drawings from localStorage', e);
        return [];
      }
    };

    setSavedDrawings(loadSavedDrawings());
  }, []);

  // Sync state history
  const handleAddHistory = (dataUrl) => {
    setHistory((prev) => [...prev, dataUrl]);
    setCurrentImage(dataUrl);
  };

  // Undo action
  const handleUndo = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      setHistory(newHistory);
      setCurrentImage(newHistory[newHistory.length - 1]);
    }
  };

  // Clear canvas action
  const handleClear = () => {
    if (history.length > 0) {
      const blankUrl = history[0];
      setHistory([blankUrl]);
      setCurrentImage(blankUrl);
    }
  };

  // Save to Local Storage
  const handleSave = () => {
    const canvas = document.querySelector('canvas[data-testid="drawing-canvas"]');
    if (!canvas) return;

    const dataUrl = canvas.toDataURL('image/png');
    const updated = [dataUrl, ...savedDrawings];
    setSavedDrawings(updated);
    localStorage.setItem('savedDrawings', JSON.stringify(updated));
  };

  // Load drawing from Gallery
  const handleLoadDrawing = (dataUrl) => {
    setHistory((prev) => [...prev, dataUrl]);
    setCurrentImage(dataUrl);
  };

  // Delete drawing from Gallery
  const handleDeleteDrawing = (indexToDelete) => {
    const updated = savedDrawings.filter((_, index) => index !== indexToDelete);
    setSavedDrawings(updated);
    localStorage.setItem('savedDrawings', JSON.stringify(updated));
  };

  // Export as PNG file
  const handleExport = () => {
    const canvas = document.querySelector('canvas[data-testid="drawing-canvas"]');
    if (!canvas) return;

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `antigravity-art-${Date.now()}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#090a0f] text-gray-100">
      {/* Header & Controls Toolbar */}
      <Toolbar
        tool={tool}
        setTool={setTool}
        color={color}
        setColor={setColor}
        brushSize={brushSize}
        setBrushSize={setBrushSize}
        onUndo={handleUndo}
        onClear={handleClear}
        onSave={handleSave}
        onExport={handleExport}
        canUndo={history.length > 1}
      />

      {/* Main Workspace */}
      <div className="flex-grow flex overflow-hidden">
        {/* Canvas Area */}
        <main className="flex-grow relative flex items-center justify-center p-6 bg-[#0b0c13] overflow-hidden">
          <div className="w-full h-full rounded-2xl overflow-hidden border border-white/5 shadow-2xl drawing-canvas-container flex items-center justify-center">
            <Canvas
              tool={tool}
              color={color}
              brushSize={brushSize}
              currentImage={currentImage}
              onAddHistory={handleAddHistory}
            />
          </div>
        </main>

        {/* Gallery Sidebar */}
        <Gallery
          drawings={savedDrawings}
          onLoadDrawing={handleLoadDrawing}
          onDeleteDrawing={handleDeleteDrawing}
        />
      </div>
    </div>
  );
}

export default App;
