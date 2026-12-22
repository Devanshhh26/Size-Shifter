export class ScoreManager {
  private distance = 0;
  private bonusPoints = 0;
  private coinsRun = 0;
  private coinCombo = 0;
  private coinComboTimer = 0;
  private bestScore: number;
  private bestDistance: number;

  constructor(bestScore: number, bestDistance: number) {
    this.bestScore = bestScore;
    this.bestDistance = bestDistance;
  }

  reset(bestScore: number, bestDistance: number): void {
    this.distance = 0;
    this.bonusPoints = 0;
    this.coinsRun = 0;
    this.coinCombo = 0;
    this.coinComboTimer = 0;
    this.bestScore = bestScore;
    this.bestDistance = bestDistance;
  }

  update(dt: number, forwardDistance: number): void {
    this.distance = Math.max(this.distance, forwardDistance);
    if (this.coinComboTimer > 0) {
      this.coinComboTimer -= dt;
      if (this.coinComboTimer <= 0) {
        this.coinCombo = 0;
      }
    }
  }

  addCoin(): number {
    this.coinsRun += 1;
    this.coinCombo += 1;
    this.coinComboTimer = 1.6;
    const bonus = 10 + Math.min(20, (this.coinCombo - 1) * 2);
    this.bonusPoints += bonus;
    return this.coinCombo;
  }

  addBonus(points: number): void {
    this.bonusPoints += Math.floor(points);
  }

  getDistance(): number {
    return Math.floor(this.distance);
  }

  getScore(): number {
    return Math.floor(this.distance * 10 + this.bonusPoints);
  }

  getCoinsRun(): number {
    return this.coinsRun;
  }

  getBestScore(): number {
    return Math.max(this.bestScore, this.getScore());
  }

  getBestDistance(): number {
    return Math.max(this.bestDistance, this.getDistance());
  }
}
