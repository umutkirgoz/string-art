export class Line {
  constructor(canvasWidth, canvasHeight, length = 200, speed = 3) {
    const angle = Math.random() * Math.PI * 2;
    const cx = length / 2 + Math.random() * (canvasWidth - length);
    const cy = length / 2 + Math.random() * (canvasHeight - length);
    const halfX = (Math.cos(angle) * length) / 2;
    const halfY = (Math.sin(angle) * length) / 2;

    this.x1 = cx - halfX;
    this.y1 = cy - halfY;
    this.x2 = cx + halfX;
    this.y2 = cy + halfY;

    const vAngle1 = Math.random() * Math.PI * 2;
    this.vx1 = Math.cos(vAngle1) * speed;
    this.vy1 = Math.sin(vAngle1) * speed;
    const vAngle2 = Math.random() * Math.PI * 2;
    this.vx2 = Math.cos(vAngle2) * speed;
    this.vy2 = Math.sin(vAngle2) * speed;

    this.hue = Math.random() * 360;
  }

  update(canvasWidth, canvasHeight) {
    this.x1 += this.vx1;
    this.y1 += this.vy1;
    this.x2 += this.vx2;
    this.y2 += this.vy2;

    this._bounceEndpoint(1, canvasWidth, canvasHeight);
    this._bounceEndpoint(2, canvasWidth, canvasHeight);

    this.hue = (this.hue + 0.5) % 360;
  }

  _bounceEndpoint(n, w, h) {
    const xKey = `x${n}`, yKey = `y${n}`;
    const vxKey = `vx${n}`, vyKey = `vy${n}`;
    let bounced = false;

    if (this[xKey] <= 0) {
      this[xKey] = 0;
      this[vxKey] = Math.abs(this[vxKey]);
      bounced = true;
    } else if (this[xKey] >= w) {
      this[xKey] = w;
      this[vxKey] = -Math.abs(this[vxKey]);
      bounced = true;
    }

    if (this[yKey] <= 0) {
      this[yKey] = 0;
      this[vyKey] = Math.abs(this[vyKey]);
      bounced = true;
    } else if (this[yKey] >= h) {
      this[yKey] = h;
      this[vyKey] = -Math.abs(this[vyKey]);
      bounced = true;
    }

    if (bounced) {
      const jitter = (Math.random() - 0.5) * 0.4;
      const speed = Math.hypot(this[vxKey], this[vyKey]);
      const angle = Math.atan2(this[vyKey], this[vxKey]) + jitter;
      this[vxKey] = Math.cos(angle) * speed;
      this[vyKey] = Math.sin(angle) * speed;
    }
  }

  getState() {
    return { x1: this.x1, y1: this.y1, x2: this.x2, y2: this.y2, hue: this.hue };
  }
}
