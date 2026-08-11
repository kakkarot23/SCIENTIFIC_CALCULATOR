/* ==========================================================================
   GUNDAMMA CALCULATOR - 2D Graphing Canvas Engine
   ========================================================================== */

class GundammaGraphingEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    // Viewport bounds
    this.xMin = -10;
    this.xMax = 10;
    this.yMin = -10;
    this.yMax = 10;

    // Multi-function curves
    this.functions = [
      { expr: 'sin(x)', color: '#00f0ff', active: true },
      { expr: 'x^2 - 4', color: '#ec4899', active: false },
      { expr: '2*x + 1', color: '#f59e0b', active: false }
    ];

    this.isDragging = false;
    this.dragStart = { x: 0, y: 0 };
    
    this.setupListeners();
    this.resizeCanvas();
  }

  resizeCanvas() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = rect.height || 420;
    this.render();
  }

  setupListeners() {
    if (!this.canvas) return;

    window.addEventListener('resize', () => this.resizeCanvas());

    this.canvas.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.dragStart = { x: e.clientX, y: e.clientY };
    });

    this.canvas.addEventListener('mousemove', (e) => {
      if (this.isDragging) {
        let dx = e.clientX - this.dragStart.x;
        let dy = e.clientY - this.dragStart.y;
        this.dragStart = { x: e.clientX, y: e.clientY };

        let xSpan = this.xMax - this.xMin;
        let ySpan = this.yMax - this.yMin;

        let dxMath = (dx / this.canvas.width) * xSpan;
        let dyMath = (dy / this.canvas.height) * ySpan;

        this.xMin -= dxMath;
        this.xMax -= dxMath;
        this.yMin += dyMath;
        this.yMax += dyMath;

        this.render();
      }
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      let zoomFactor = e.deltaY < 0 ? 0.9 : 1.1;
      this.zoom(zoomFactor);
    });
  }

  zoom(factor) {
    let xCenter = (this.xMin + this.xMax) / 2;
    let yCenter = (this.yMin + this.yMax) / 2;

    let xSpan = (this.xMax - this.xMin) * factor;
    let ySpan = (this.yMax - this.yMin) * factor;

    this.xMin = xCenter - xSpan / 2;
    this.xMax = xCenter + xSpan / 2;
    this.yMin = yCenter - ySpan / 2;
    this.yMax = yCenter + ySpan / 2;

    this.render();
  }

  resetView() {
    this.xMin = -10;
    this.xMax = 10;
    this.yMin = -10;
    this.yMax = 10;
    this.render();
  }

  toScreenX(x) {
    return ((x - this.xMin) / (this.xMax - this.xMin)) * this.canvas.width;
  }

  toScreenY(y) {
    return this.canvas.height - ((y - this.yMin) / (this.yMax - this.yMin)) * this.canvas.height;
  }

  toMathX(px) {
    return this.xMin + (px / this.canvas.width) * (this.xMax - this.xMin);
  }

  render() {
    if (!this.canvas || !this.ctx) return;
    const w = this.canvas.width;
    const h = this.canvas.height;

    this.ctx.clearRect(0, 0, w, h);

    // Draw Grid
    this.drawGrid(w, h);

    // Draw Axes
    this.drawAxes(w, h);

    // Draw Active Curves
    for (let fnObj of this.functions) {
      if (fnObj.active && fnObj.expr.trim() !== '') {
        this.drawFunction(fnObj.expr, fnObj.color);
      }
    }
  }

  drawGrid(w, h) {
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    this.ctx.lineWidth = 1;

    let xStep = this.calculateGridStep(this.xMax - this.xMin);
    let yStep = this.calculateGridStep(this.yMax - this.yMin);

    let startX = Math.floor(this.xMin / xStep) * xStep;
    for (let x = startX; x <= this.xMax; x += xStep) {
      let px = this.toScreenX(x);
      this.ctx.beginPath();
      this.ctx.moveTo(px, 0);
      this.ctx.lineTo(px, h);
      this.ctx.stroke();
    }

    let startY = Math.floor(this.yMin / yStep) * yStep;
    for (let y = startY; y <= this.yMax; y += yStep) {
      let py = this.toScreenY(y);
      this.ctx.beginPath();
      this.ctx.moveTo(0, py);
      this.ctx.lineTo(w, py);
      this.ctx.stroke();
    }
  }

  calculateGridStep(span) {
    let raw = span / 10;
    let exp = Math.floor(Math.log10(raw));
    let frac = raw / Math.pow(10, exp);
    let niceFrac = 1;
    if (frac >= 1.5 && frac < 3.5) niceFrac = 2;
    else if (frac >= 3.5 && frac < 7.5) niceFrac = 5;
    else if (frac >= 7.5) niceFrac = 10;
    return niceFrac * Math.pow(10, exp);
  }

  drawAxes(w, h) {
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    this.ctx.lineWidth = 2;

    let xAxisY = this.toScreenY(0);
    let yAxisX = this.toScreenX(0);

    // X Axis
    if (xAxisY >= 0 && xAxisY <= h) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, xAxisY);
      this.ctx.lineTo(w, xAxisY);
      this.ctx.stroke();
    }

    // Y Axis
    if (yAxisX >= 0 && yAxisX <= w) {
      this.ctx.beginPath();
      this.ctx.moveTo(yAxisX, 0);
      this.ctx.lineTo(yAxisX, h);
      this.ctx.stroke();
    }
  }

  drawFunction(expr, color) {
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = 2.5;
    this.ctx.beginPath();

    const w = this.canvas.width;
    let isDrawing = false;
    let engine = window.gundammaEngine;

    for (let px = 0; px <= w; px += 2) {
      let x = this.toMathX(px);
      try {
        engine.variables['x'] = x;
        let y = engine.evaluate(expr);

        if (typeof y === 'number' && !isNaN(y) && isFinite(y)) {
          let py = this.toScreenY(y);
          if (py >= -h && py <= h * 2) {
            if (!isDrawing) {
              this.ctx.moveTo(px, py);
              isDrawing = true;
            } else {
              this.ctx.lineTo(px, py);
            }
          } else {
            isDrawing = false;
          }
        } else {
          isDrawing = false;
        }
      } catch (e) {
        isDrawing = false;
      }
    }
    this.ctx.stroke();
  }
}

// Global Export
window.GundammaGraphingEngine = GundammaGraphingEngine;
