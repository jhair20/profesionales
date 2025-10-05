import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FloatLabel } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-input',
  imports: [InputTextModule, FloatLabel, FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './input.html',
  styleUrl: './input.scss'
})
export class Input {
  minWidth = input<string>();
  label = input<string>();
  control = input<FormControl | any>(new FormControl());
}
