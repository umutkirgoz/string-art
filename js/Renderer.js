export class Renderer {
  constructor(canvas, maxHistory = 15) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.maxHistory = maxHistory;
    this.history = [];
  }

  addFrame(state) {
    this.history.push({ ...state });
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    }
  }

  getOpacity(index, total) {
    return (index + 1) / total;
  }

  render() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.renderWithoutClear();
  }

  renderWithoutClear() {
    const total = this.history.length;
    this.history.forEach((state, i) => {
      this._drawLine(state, this.getOpacity(i, total));
    });
  }

  _drawLine(state, opacity) {
    const { x1, y1, x2, y2, hue } = state;
    const grad = this.ctx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, `hsla(${hue}, 100%, 60%, ${opacity})`);
    grad.addColorStop(0.5, `hsla(${(hue + 60) % 360}, 100%, 70%, ${opacity})`);
    grad.addColorStop(1, `hsla(${(hue + 120) % 360}, 100%, 60%, ${opacity})`);

    this.ctx.save();
    this.ctx.strokeStyle = grad;
    this.ctx.lineWidth = 2;
    this.ctx.lineCap = 'round';
    this.ctx.globalAlpha = opacity;
    this.ctx.beginPath();
    this.ctx.moveTo(x1, y1);
    this.ctx.lineTo(x2, y2);
    this.ctx.stroke();
    this.ctx.restore();
  }
}
