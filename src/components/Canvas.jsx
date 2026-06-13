import { useRef, useEffect, useCallback } from 'react';

const Canvas = ({
  tool,
  color,
  brushSize,
  currentImage,
  onAddHistory
}) => {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const startPosRef = useRef({ x: 0, y: 0 });
  const lastPosRef = useRef({ x: 0, y: 0 });
  const snapshotRef = useRef(null);
  const initialBlankUrlRef = useRef('');
  const lastSavedFromCanvasRef = useRef('');

  // Setup context properties
  const configureContext = useCallback((ctx, customColor = color, customSize = brushSize, customTool = tool) => {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = customSize;

    if (customTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)'; // values don't matter much for destination-out
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = customColor;
    }
  }, [color, brushSize, tool]);

  // Resize canvas for High-DPI and preserve content
  const resizeCanvas = useCallback((isInitial = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const container = canvas.parentElement;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    // Store current contents to redraw after resize
    const tempUrl = canvas.toDataURL();

    // Set display dimensions in CSS pixels
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    // Set actual grid resolution
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    // Re-apply drawing context properties
    configureContext(ctx);

    if (isInitial) {
      // Clear canvas to white/transparent
      ctx.clearRect(0, 0, rect.width, rect.height);
      // Capture the initial blank state and trigger history callback
      const initialUrl = canvas.toDataURL();
      initialBlankUrlRef.current = initialUrl;
      onAddHistory(initialUrl);
    } else {
      // Restore contents
      const img = new Image();
      img.src = tempUrl;
      img.onload = () => {
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
      };
    }
  }, [configureContext, onAddHistory]);

  // Handle image load from props (e.g. Undo/Load/Clear)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !currentImage) return;

    // If the image matches what we just drew locally, skip reloading to prevent flickering/vanishing
    if (currentImage === lastSavedFromCanvasRef.current) {
      return;
    }

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();

    // Clear synchronously to handle instant clear actions
    ctx.clearRect(0, 0, rect.width, rect.height);

    // If it's the blank state, we are done
    if (currentImage === initialBlankUrlRef.current) {
      return;
    }

    const img = new Image();
    img.onload = () => {
      // Clear again to prevent any race condition
      ctx.clearRect(0, 0, rect.width, rect.height);
      // Disable global composite operation temporarily to draw the restoration image
      const prevGCO = ctx.globalCompositeOperation;
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(img, 0, 0, rect.width, rect.height);
      // Restore the GCO for tool drawing
      ctx.globalCompositeOperation = prevGCO;
    };
    img.src = currentImage; // Set src AFTER assigning onload to prevent cached data URL race conditions
  }, [currentImage]);

  // Handle initial mount and resize listener
  useEffect(() => {
    // Small timeout to let parent container layout stabilize
    const timer = setTimeout(() => {
      resizeCanvas(true);
    }, 50);

    const handleResizeEvent = () => {
      resizeCanvas(false);
    };

    window.addEventListener('resize', handleResizeEvent);

    // Expose window verification function
    window.getCanvasDataURL = () => {
      if (canvasRef.current) {
        return canvasRef.current.toDataURL('image/png');
      }
      return '';
    };

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResizeEvent);
      delete window.getCanvasDataURL;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update properties when tool/color/brushSize changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    configureContext(ctx);
  }, [configureContext]);

  // Coordinate mapper relative to canvas client rect
  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();

    let clientX, clientY;

    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  // Start Drawing
  const startDrawing = (e) => {
    const coords = getCoordinates(e);
    if (!coords) return;

    isDrawingRef.current = true;
    startPosRef.current = coords;
    lastPosRef.current = coords;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Take snapshot for line/shape preview drawing
    snapshotRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height);

    // If pen or eraser, draw initial point immediately
    if (tool === 'pen' || tool === 'eraser') {
      ctx.beginPath();
      ctx.moveTo(coords.x, coords.y);
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
    }
  };

  // Draw Stroke
  const draw = (e) => {
    if (!isDrawingRef.current) return;

    const coords = getCoordinates(e);
    if (!coords) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const startX = startPosRef.current.x;
    const startY = startPosRef.current.y;

    if (tool === 'pen' || tool === 'eraser') {
      ctx.beginPath();
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
      lastPosRef.current = coords;
    } else {
      // Shape tools need preview rendering
      if (snapshotRef.current) {
        // Restore snapshot
        ctx.putImageData(snapshotRef.current, 0, 0);

        // Draw current preview
        ctx.beginPath();
        if (tool === 'line') {
          ctx.moveTo(startX, startY);
          ctx.lineTo(coords.x, coords.y);
          ctx.stroke();
        } else if (tool === 'rectangle') {
          ctx.strokeRect(startX, startY, coords.x - startX, coords.y - startY);
        } else if (tool === 'circle') {
          const radius = Math.sqrt(
            Math.pow(coords.x - startX, 2) + Math.pow(coords.y - startY, 2)
          );
          ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
          ctx.stroke();
        }
      }
    }
  };

  // End Drawing
  const stopDrawing = () => {
    if (isDrawingRef.current) {
      isDrawingRef.current = false;
      snapshotRef.current = null;

      // Capture final canvas state and save to history
      const canvas = canvasRef.current;
      if (canvas) {
        const dataUrl = canvas.toDataURL();
        lastSavedFromCanvasRef.current = dataUrl; // Record the URL we just saved
        onAddHistory(dataUrl);
      }
    }
  };

  return (
    <canvas
      ref={canvasRef}
      data-testid="drawing-canvas"
      data-test-id="drawing-canvas"
      className="block cursor-crosshair bg-slate-950/95 touch-none outline-none select-none transition-shadow"
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
      onTouchStart={(e) => {
        e.preventDefault();
        startDrawing(e);
      }}
      onTouchMove={(e) => {
        e.preventDefault();
        draw(e);
      }}
      onTouchEnd={(e) => {
        e.preventDefault();
        stopDrawing();
      }}
    />
  );
};

export default Canvas;
