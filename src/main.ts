import { GameManager } from './managers/GameManager';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
const uiRoot = document.getElementById('ui-layer') as HTMLElement | null;

if (canvas && uiRoot) {
  new GameManager(canvas, uiRoot);
} else {
  console.error('SIZE MATTERS: Missing #game-canvas or #ui-layer root elements.');
}
