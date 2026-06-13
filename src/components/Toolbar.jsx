
const Toolbar = ({
  tool,
  setTool,
  color,
  setColor,
  brushSize,
  setBrushSize,
  onUndo,
  onClear,
  onSave,
  onExport,
  canUndo
}) => {
  const tools = [
    {
      id: 'pen',
      label: 'Pen',
      testId: 'tool-pen',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      )
    },
    {
      id: 'eraser',
      label: 'Eraser',
      testId: 'tool-eraser',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      )
    },
    {
      id: 'line',
      label: 'Line',
      testId: 'tool-line',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 20L20 4" />
        </svg>
      )
    },
    {
      id: 'rectangle',
      label: 'Rectangle',
      testId: 'tool-rectangle',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="4" y="4" width="16" height="16" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      id: 'circle',
      label: 'Circle',
      testId: 'tool-circle',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    }
  ];

  return (
    <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 z-10">
      {/* Brand Section */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-2.22 1.124l-3.197 3.197m0 0a1.5 1.5 0 002.122 2.122l3.197-3.197a3 3 0 001.124-2.22m-4.317-1.025a1.5 1.5 0 01-1.025-4.317l9.745-9.745a3 3 0 014.243 0l3.03 3.03a3 3 0 010 4.243l-9.745 9.745a1.5 1.5 0 01-4.317-1.025z" />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 m-0 leading-none">
            Antigravity Canvas
          </h1>
          <span className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">Interactive Studio</span>
        </div>
      </div>

      {/* Tool Selection */}
      <div className="flex items-center gap-1.5 bg-black/30 p-1.5 rounded-xl border border-white/5">
        {tools.map((t) => {
          const isActive = tool === t.id;
          return (
            <button
              key={t.id}
              data-testid={t.testId}
              data-test-id={t.testId}
              onClick={() => setTool(t.id)}
              className={`p-2.5 rounded-lg flex items-center gap-2 font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/35'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
              }`}
              title={`Use ${t.label} Tool`}
            >
              {t.icon}
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Brush Settings */}
      <div className="flex items-center gap-6 bg-black/20 px-4 py-2 rounded-xl border border-white/5">
        {/* Color Picker */}
        <div className="flex items-center gap-2.5">
          <label className="text-xs text-gray-400 font-semibold select-none">Color</label>
          <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-white/20 shadow-inner group cursor-pointer">
            <input
              type="color"
              data-testid="color-picker"
              data-test-id="color-picker"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="absolute inset-[-4px] w-[calc(100%+8px)] h-[calc(100%+8px)] cursor-pointer outline-none border-none bg-transparent"
              title="Choose Drawing Color"
            />
          </div>
        </div>

        {/* Brush Size */}
        <div className="flex items-center gap-3">
          <label className="text-xs text-gray-400 font-semibold select-none">Size</label>
          <input
            type="range"
            data-testid="brush-size-slider"
            data-test-id="brush-size-slider"
            min="1"
            max="50"
            value={brushSize}
            onChange={(e) => setBrushSize(parseInt(e.target.value, 10))}
            className="w-24 sm:w-32 h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-purple-500 focus:outline-none"
            title="Adjust Brush Size"
          />
          <span className="text-xs font-mono font-bold text-purple-400 w-5 text-right select-none">{brushSize}px</span>
        </div>
      </div>

      {/* Actions (Undo, Clear, Save, Export) */}
      <div className="flex items-center gap-2">
        {/* Undo */}
        <button
          data-testid="undo-button"
          data-test-id="undo-button"
          onClick={onUndo}
          disabled={!canUndo}
          className={`p-2.5 rounded-lg border flex items-center justify-center transition-all ${
            canUndo
              ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white'
              : 'border-white/5 text-gray-600 cursor-not-allowed'
          }`}
          title="Undo Last Action"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
          </svg>
        </button>

        {/* Clear */}
        <button
          data-testid="clear-canvas-button"
          data-test-id="clear-canvas-button"
          onClick={onClear}
          className="p-2.5 rounded-lg bg-red-950/20 border border-red-500/20 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all flex items-center justify-center"
          title="Clear Canvas"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>

        <div className="h-6 w-px bg-white/10 mx-1"></div>

        {/* Save */}
        <button
          data-testid="save-storage-button"
          data-test-id="save-storage-button"
          onClick={onSave}
          className="p-2.5 rounded-lg bg-green-950/20 border border-green-500/20 text-green-400 hover:bg-green-500/20 hover:text-green-300 transition-all flex items-center justify-center"
          title="Save Drawing to Storage"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
        </button>

        {/* Export */}
        <button
          data-testid="export-png-button"
          data-test-id="export-png-button"
          onClick={onExport}
          className="p-2.5 rounded-lg bg-blue-950/20 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 hover:text-blue-300 transition-all flex items-center justify-center"
          title="Export as PNG"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
