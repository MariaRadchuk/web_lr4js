import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header>
      <h1>Лабораторна робота №9. Angular</h1>
      <p>Виконала студентка Радчук Марія Олександрівна</p>
      <p>Група: КН-31</p>
      <p>Варіант: 4</p>
    </header>
  `,
  styles: [`
    header {
      background: #2c3e50;
      color: white;
      padding: 30px 20px;
      text-align: center;
      border-radius: 0 0 15px 15px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    }
    h1 { margin: 0; font-size: 2.5em; }
    h2 { margin: 10px 0 0; font-weight: 300; }
  `]
})
export class HeaderComponent {}