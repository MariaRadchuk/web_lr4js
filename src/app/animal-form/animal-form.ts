import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Animal } from '../models/animal';
import { Cat } from '../models/cat';

@Component({
  selector: 'app-animal-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './animal-form.html',
  styleUrls: ['./animal-form.css']
})
export class AnimalFormComponent implements OnInit {
  animals: Animal[] = [];
  isCat = false;
  form!: FormGroup;

  ngOnInit(): void {
    this.createForm();
  }

  private createForm(): void {
    if (this.isCat) {
      this.form = new FormGroup({
        name: new FormControl('', [Validators.required, Validators.minLength(2)]),
        height: new FormControl(null, [Validators.required, Validators.min(0.1), Validators.max(3)]),
        breed: new FormControl('', Validators.required),
      });
    } else {
      this.form = new FormGroup({
        name: new FormControl('', [Validators.required, Validators.minLength(2)]),
        height: new FormControl(null, [Validators.required, Validators.min(0.1), Validators.max(3)]),
        k: new FormControl(null, [Validators.required, Validators.min(0.1)]), // обов'язкове поле!
      });
    }
  }

  toggleType(): void {
    this.isCat = !this.isCat;
    this.createForm();
  }

  onSubmit(): void {
    if (this.form.valid) {
      const data = this.form.value;
      let animal: Animal;

      if (this.isCat) {
        animal = new Cat(data.name!, data.height!, data.breed!);
      } else {
        animal = new Animal(data.name!, data.height!, data.k!);
      }

      this.animals.push(animal);
      this.form.reset();
    }
  }
}