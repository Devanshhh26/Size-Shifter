import type { ChaosEventId } from '../types/game';

export interface DevPanelActions {
  onToggleGodMode: (enabled: boolean) => void;
  onTriggerChaos: (id: ChaosEventId) => void;
  onTriggerDoubleChaos: () => void;
  onClearChaos: () => void;
  onJumpTime: (seconds: number) => void;
  onAddCoins: (amount: number) => void;
}

/**
 * TEMPORARY DEV-ONLY TEST PANEL.
 * Only mounted when `import.meta.env.DEV` is true (automatically excluded from `npm run build` production output).
 * To remove completely later: delete `src/dev/DevPanel.ts` and the `devPanel` block in `GameManager.ts`.
 */
export class DevPanel {
  private readonly root: HTMLElement;
  private readonly body: HTMLElement;
  private readonly toggleBtn: HTMLButtonElement;
  private readonly godBtn: HTMLButtonElement;
  private godMode = false;
  private open = false;

  constructor(actions: DevPanelActions) {
    this.root = document.createElement('div');
    this.root.style.cssText = `
      position: fixed;
      top: 66px;
      right: 12px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 6px;
      font-family: system-ui, -apple-system, sans-serif;
      pointer-events: none;
    `;

    this.toggleBtn = document.createElement('button');
    this.toggleBtn.textContent = '🛠 DEV';
    this.toggleBtn.style.cssText = `
      pointer-events: auto;
      padding: 5px 11px;
      border-radius: 999px;
      border: 2.5px solid #1a2238;
      background: #1a2238;
      color: #ffd43b;
      font-weight: 900;
      font-size: 11px;
      letter-spacing: 0.06em;
      cursor: pointer;
      box-shadow: 0 3px 0 rgba(0,0,0,0.35);
    `;
    this.toggleBtn.addEventListener('click', () => {
      this.open = !this.open;
      this.body.style.display = this.open ? 'flex' : 'none';
    });

    this.body = document.createElement('div');
    this.body.style.cssText = `
      pointer-events: auto;
      display: none;
      flex-direction: column;
      gap: 6px;
      width: 210px;
      padding: 10px;
      border-radius: 16px;
      border: 3px solid #1a2238;
      background: rgba(15, 23, 42, 0.92);
      color: #fff;
      box-shadow: 0 10px 26px rgba(0,0,0,0.4);
      backdrop-filter: blur(6px);
      font-size: 11px;
    `;

    const mkBtn = (label: string, bg: string, fg: string, onClick: () => void): HTMLButtonElement => {
      const b = document.createElement('button');
      b.textContent = label;
      b.style.cssText = `
        border: 2px solid #0f172a;
        border-radius: 9px;
        background: ${bg};
        color: ${fg};
        font-weight: 800;
        font-size: 10px;
        padding: 5px 6px;
        cursor: pointer;
      `;
      b.addEventListener('click', onClick);
      return b;
    };

    // God mode toggle
    this.godBtn = mkBtn('🛡 GOD MODE: OFF', '#475569', '#fff', () => {
      this.godMode = !this.godMode;
      this.godBtn.textContent = this.godMode ? '🛡 GOD MODE: ON' : '🛡 GOD MODE: OFF';
      this.godBtn.style.background = this.godMode ? '#22c55e' : '#475569';
      this.toggleBtn.textContent = this.godMode ? '🛠 DEV · GOD' : '🛠 DEV';
      this.toggleBtn.style.background = this.godMode ? '#16a34a' : '#1a2238';
      this.toggleBtn.style.color = '#fff';
      actions.onToggleGodMode(this.godMode);
    });
    this.body.appendChild(this.godBtn);

    const lbl = document.createElement('div');
    lbl.textContent = 'TRIGGER CHAOS NOW:';
    lbl.style.cssText = 'font-weight:800;opacity:0.75;letter-spacing:0.06em;margin-top:2px;';
    this.body.appendChild(lbl);

    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:4px;';
    const events: Array<[string, ChaosEventId, string]> = [
      ['LOW G', 'low_gravity', '#38bdf8'],
      ['HIGH G', 'high_gravity', '#f97316'],
      ['BOUNCE', 'bounce_world', '#ec4899'],
      ['SLIP', 'slippery_world', '#22d3ee'],
      ['LAVA', 'lava_rising', '#ef4444'],
      ['GIANT W', 'giant_world', '#a855f7'],
      ['REVERSE', 'reverse_gravity', '#10b981'],
      ['ROTATE', 'chaos_rotation', '#eab308'],
    ];
    for (const [text, id, color] of events) {
      grid.appendChild(mkBtn(text, color, '#0f172a', () => actions.onTriggerChaos(id)));
    }
    this.body.appendChild(grid);

    const row = document.createElement('div');
    row.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:4px;';
    row.appendChild(mkBtn('DOUBLE ⚡', '#f43f5e', '#fff', () => actions.onTriggerDoubleChaos()));
    row.appendChild(mkBtn('CLEAR', '#e2e8f0', '#0f172a', () => actions.onClearChaos()));
    this.body.appendChild(row);

    const util = document.createElement('div');
    util.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:2px;';
    util.appendChild(mkBtn('+30s LVL', '#fbbf24', '#0f172a', () => actions.onJumpTime(30)));
    util.appendChild(mkBtn('+500 🪙', '#34d399', '#0f172a', () => actions.onAddCoins(500)));
    this.body.appendChild(util);

    const note = document.createElement('div');
    note.textContent = 'Dev-only (stripped in build)';
    note.style.cssText = 'font-size:9px;opacity:0.55;text-align:center;margin-top:2px;';
    this.body.appendChild(note);

    this.root.append(this.toggleBtn, this.body);
    document.body.appendChild(this.root);
  }

  dispose(): void {
    this.root.remove();
  }
}
