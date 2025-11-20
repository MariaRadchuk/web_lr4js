import { Animal } from './animal';

export class Cat extends Animal {
  constructor(
    name: string,
    height: number,
    public breed: string
  ) {
    super(name, height, 15, 'cat'); // k завжди 15
  }

  // ПЕРЕВИЗНАЧЕНИЙ метод — саме це і вимагає варіант 4!
  override getWeightForDisplay(): string {
    return `${(this.getWeightKg() * 1000).toFixed(0)} г`;
  }

  override getDisplayName(): string {
    return `Кішка: ${this.name}, Порода: ${this.breed}`;
  }
}