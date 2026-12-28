/** Counts time on one question. It can be paused while the tab is hidden. */
export class Stopwatch {
  private since: number | null = null;

  constructor(private banked = 0) {}

  start() {
    this.since ??= performance.now();
  }
  pause() {
    this.banked = this.read();
    this.since = null;
  }
  reset() {
    this.banked = 0;
    this.since = null;
  }
  read() {
    return this.banked + (this.since === null ? 0 : performance.now() - this.since);
  }
}
