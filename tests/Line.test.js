import { Line } from '../js/Line.js';

describe('Line — initialization', () => {
  const W = 800, H = 600;

  test('endpoints are within canvas bounds', () => {
    const line = new Line(W, H, 200);
    expect(line.x1).toBeGreaterThanOrEqual(0);
    expect(line.x1).toBeLessThanOrEqual(W);
    expect(line.y1).toBeGreaterThanOrEqual(0);
    expect(line.y1).toBeLessThanOrEqual(H);
    expect(line.x2).toBeGreaterThanOrEqual(0);
    expect(line.x2).toBeLessThanOrEqual(W);
    expect(line.y2).toBeGreaterThanOrEqual(0);
    expect(line.y2).toBeLessThanOrEqual(H);
  });

  test('hue is in range 0-360', () => {
    const line = new Line(W, H, 200);
    expect(line.hue).toBeGreaterThanOrEqual(0);
    expect(line.hue).toBeLessThan(360);
  });
});

describe('Line — update moves endpoints by velocity', () => {
  test('x1 advances by vx1 each update', () => {
    const line = new Line(800, 600, 200);
    line.x1 = 400; line.y1 = 300;
    line.x2 = 200; line.y2 = 300;
    line.vx1 = 5; line.vy1 = 0;
    line.vx2 = 0; line.vy2 = 0;
    line.update(800, 600);
    expect(line.x1).toBe(405);
  });
});

describe('Line — bounce on left wall', () => {
  test('vx1 becomes positive when x1 <= 0', () => {
    const line = new Line(800, 600, 200);
    line.x1 = 2; line.y1 = 300;
    line.x2 = 200; line.y2 = 300;
    line.vx1 = -5; line.vy1 = 0;
    line.vx2 = 0; line.vy2 = 0;
    const spy = jest.spyOn(Math, 'random').mockReturnValue(0.5);
    line.update(800, 600);
    expect(line.vx1).toBeGreaterThan(0);
    spy.mockRestore();
  });
});

describe('Line — bounce on right wall', () => {
  test('vx1 becomes negative when x1 >= width', () => {
    const line = new Line(800, 600, 200);
    line.x1 = 798; line.y1 = 300;
    line.x2 = 200; line.y2 = 300;
    line.vx1 = 5; line.vy1 = 0;
    line.vx2 = 0; line.vy2 = 0;
    const spy = jest.spyOn(Math, 'random').mockReturnValue(0.5);
    line.update(800, 600);
    expect(line.vx1).toBeLessThan(0);
    spy.mockRestore();
  });
});

describe('Line — bounce on top wall', () => {
  test('vy1 becomes positive when y1 <= 0', () => {
    const line = new Line(800, 600, 200);
    line.x1 = 300; line.y1 = 2;
    line.x2 = 300; line.y2 = 300;
    line.vx1 = 0; line.vy1 = -5;
    line.vx2 = 0; line.vy2 = 0;
    const spy = jest.spyOn(Math, 'random').mockReturnValue(0.5);
    line.update(800, 600);
    expect(line.vy1).toBeGreaterThan(0);
    spy.mockRestore();
  });
});

describe('Line — getState returns snapshot', () => {
  test('getState returns correct coordinates and hue', () => {
    const line = new Line(800, 600, 200);
    line.x1 = 100; line.y1 = 200;
    line.x2 = 300; line.y2 = 400;
    line.hue = 120;
    const state = line.getState();
    expect(state).toEqual({ x1: 100, y1: 200, x2: 300, y2: 400, hue: 120 });
  });
});
