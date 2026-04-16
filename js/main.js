import { Line } from './Line.js';
import { Renderer } from './Renderer.js';

const canvas = document.getElementById('canvas');

let lineObjects = [];
let intervalId = null;

function getSettings() {
  return {
    count: parseInt(document.getElementById('lineCount').value, 10),
    length: parseInt(document.getElementById('lineLength').value, 10),
    speed: parseInt(document.getElementById('speed').value, 10),
  };
}

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initLines() {
  const { count, length, speed } = getSettings();
  lineObjects = Array.from({ length: count }, () => ({
    line: new Line(canvas.width, canvas.height, length, speed),
    renderer: new Renderer(canvas, 15),
  }));
}

function tick() {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  lineObjects.forEach(({ line, renderer }) => {
    line.update(canvas.width, canvas.height);
    renderer.addFrame(line.getState());
    renderer.renderWithoutClear();
  });
}

function start() {
  if (intervalId) clearInterval(intervalId);
  initLines();
  intervalId = setInterval(tick, 20);
}

window.addEventListener('resize', () => {
  resize();
  start();
});

['lineCount', 'lineLength', 'speed'].forEach(id => {
  const input = document.getElementById(id);
  const valSpan = document.getElementById(`${id}Val`);
  input.addEventListener('input', () => {
    valSpan.textContent = input.value;
    start();
  });
});

resize();
start();
