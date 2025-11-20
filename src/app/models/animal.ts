export class Animal {
  constructor(
    public name: string,
    public height: number,
    public k: number,                 // обов'язково вводиться користувачем
    public type: 'animal' | 'cat' = 'animal'
  ) {}

  // Вага в кілограмах
  getWeightKg(): number {
    return this.k * Math.pow(this.height, 3);
  }

  // Показуємо в кг
  getWeightForDisplay(): string {
    return `${this.getWeightKg().toFixed(2)} кг`;
  }

  getDisplayName(): string {
    return `Тварина: ${this.name}`;
  }
}