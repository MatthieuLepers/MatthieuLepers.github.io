export type FGenerateFrame = (timestamp: number) => void;

export class Task {
  public readonly id = crypto.randomUUID();
  public enabled = true;

  constructor(
    private generateFrame?: FGenerateFrame,
  ) {}

  public frame(timestamp: number): void {
    this.generateFrame?.(timestamp);
  }
}
