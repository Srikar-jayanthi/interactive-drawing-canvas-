
const Gallery = ({ drawings, onLoadDrawing, onDeleteDrawing }) => {
  return (
    <div className="w-72 border-l border-white/10 bg-black/20 flex flex-col h-full overflow-hidden select-none">
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <h2 className="text-sm font-bold text-gray-200 tracking-wide flex items-center gap-2 m-0 uppercase">
          <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Saved Gallery
        </h2>
        <span className="px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-[10px] font-bold text-purple-400">
          {drawings.length} {drawings.length === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      {/* Gallery List */}
      <div 
        data-testid="gallery-container" 
        data-test-id="gallery-container" 
        className="flex-grow p-4 overflow-y-auto space-y-4"
      >
        {drawings.length === 0 ? (
          <div className="h-48 flex flex-col items-center justify-center text-center p-4 border border-dashed border-white/5 rounded-2xl bg-white/[0.01]">
            <svg className="w-10 h-10 text-gray-600 mb-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xs text-gray-400 font-semibold mb-0.5">No drawings yet</span>
            <p className="text-[10px] text-gray-500 max-w-[180px]">
              Click the save button on the toolbar to preserve your canvas creations here.
            </p>
          </div>
        ) : (
          drawings.map((drawing, index) => {
            const dataUrl = typeof drawing === 'string' ? drawing : drawing?.dataUrl || '';
            const name = typeof drawing === 'string' ? `Drawing ${drawings.length - index}` : drawing?.name || `Drawing ${drawings.length - index}`;
            const date = typeof drawing === 'string' ? 'Saved Session' : drawing?.date || 'Saved Session';
            const id = typeof drawing === 'string' ? `drawing-${index}` : drawing?.id || `drawing-${index}`;

            return (
              <div
                key={id}
                data-testid={`gallery-item-${index}`}
                data-test-id={`gallery-item-${index}`}
                onClick={() => onLoadDrawing(dataUrl)}
                className="glass-card rounded-xl overflow-hidden cursor-pointer group flex flex-col relative"
                title="Click to load drawing onto canvas"
              >
                {/* Thumbnail Container */}
                <div className="aspect-[4/3] bg-[#12131a] relative flex items-center justify-center overflow-hidden border-b border-white/5">
                  <img
                    src={dataUrl}
                    alt={name}
                    className="max-w-full max-h-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
                    // Ensure load verification doesn't fail on slow connections (using inline base64 string)
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <div className="p-2 rounded-full bg-purple-600 text-white shadow-lg scale-90 group-hover:scale-100 transition-transform duration-200">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Meta */}
                <div className="p-3 bg-black/10 flex items-center justify-between">
                  <div className="min-w-0 pr-2">
                    <p className="text-xs font-semibold text-gray-200 truncate leading-snug">
                      {name}
                    </p>
                    <p className="text-[10px] text-gray-500 font-medium truncate mt-0.5">
                      {date}
                    </p>
                  </div>

                {onDeleteDrawing && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Avoid loading the drawing when trying to delete it
                      onDeleteDrawing(drawing.id || index);
                    }}
                    className="p-1.5 rounded-md text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors flex-shrink-0"
                    title="Delete Drawing"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          );
        })
      )}
      </div>
    </div>
  );
};

export default Gallery;
