import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { FloatLabel } from "primeng/floatlabel";

@Component({
  selector: 'app-calendar',
  imports: [DatePickerModule, FormsModule, FloatLabel, CommonModule, ReactiveFormsModule],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss'
})
export class Calendar {
  date: Date | undefined;
  control = input<FormControl | any>(new FormControl()); 
  minWidth = input<string>();
  label = input<string>();
}
