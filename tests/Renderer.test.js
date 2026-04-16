import { Renderer } from '../js/Renderer.js';

function makeCanvas() {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 600;
  return canvas;
}

describe('Renderer — history management', () => {
  test('addFrame adds state to history', () => {
    const r = new Renderer(makeCanvas(), 15);
    r.addFrame({ x1: 0, y1: 0, x2: 100, y2: 100, hue: 0 });
    expect(r.history).toHaveLength(1);
  });

  test('history is capped at maxHistory', () => {
    const r = new Renderer(makeCanvas(), 5);
    for (let i = 0; i < 10; i++) {
      r.addFrame({ x1: i, y1: 0, x2: 100, y2: 100, hue: i * 10 });
    }
    expect(r.history).toHaveLength(5);
  });

  test('oldest entry is removed when history overflows', () => {
    const r = new Renderer(makeCanvas(), 3);
    r.addFrame({ x1: 1, y1: 0, x2: 100, y2: 100, hue: 0 });
    r.addFrame({ x1: 2, y1: 0, x2: 100, y2: 100, hue: 0 });
    r.addFrame({ x1: 3, y1: 0, x2: 100, y2: 100, hue: 0 });
    r.addFrame({ x1: 4, y1: 0, x2: 100, y2: 100, hue: 0 });
    expect(r.history[0].x1).toBe(2);
  });
});

describe('Renderer — opacity calculation', () => {
  test('getOpacity returns 1 for the newest entry (index === total - 1)', () => {
    const r = new Renderer(makeCanvas(), 10);
    expect(r.getOpacity(9, 10)).toBeCloseTo(1);
  });

  test('getOpacity returns 0.1 for the oldest entry (index 0, total 10)', () => {
    const r = new Renderer(makeCanvas(), 10);
    expect(r.getOpacity(0, 10)).toBeCloseTo(0.1);
  });
});

describe('Renderer — renderWithoutClear', () => {
  test('calls _drawLine once per history entry', () => {
    const r = new Renderer(makeCanvas(), 5);
    r._drawLine = jest.fn();
    r.addFrame({ x1: 0, y1: 0, x2: 100, y2: 100, hue: 0 });
    r.addFrame({ x1: 10, y1: 0, x2: 110, y2: 100, hue: 30 });
    r.renderWithoutClear();
    expect(r._drawLine).toHaveBeenCalledTimes(2);
  });
});
