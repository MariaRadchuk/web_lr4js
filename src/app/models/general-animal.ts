// import { Animal } from './animal';

// export class GeneralAnimal extends Animal {
//   constructor(
//     name: string,
//     height: number,
//     private k: number
//   ) {
//     super(name, height, 'animal');
//   }

//   getK(): number {
//     return this.k;
//   }

//   override getDisplayName(): string {
//     return `Тварина: ${this.name}`;
//   }

//   // Звичайна тварина показує вагу в кілограмах
//   override getWeightForDisplay(): string {
//     return `${this.getWeightKg().toFixed(2)} кг`;
//   }
// }