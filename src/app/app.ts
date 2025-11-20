import { Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { AnimalFormComponent } from './animal-form/animal-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, AnimalFormComponent],
  template: `
    <app-header></app-header>
    <app-animal-form></app-animal-form>
  `
})
export class AppComponent { }