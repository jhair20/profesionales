import { Component, OnInit } from '@angular/core';
import { Card } from "../../../shared/components/atoms/card/card";
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Button } from "../../../shared/components/atoms/button/button";
import { Input } from "../../../shared/components/atoms/input/input";
import { Calendar } from "../../../shared/components/atoms/calendar/calendar";
import { Router } from '@angular/router';
import { LocalStorageService } from '../../../shared/services/localstorage.service';

@Component({
  selector: 'app-professional-add',
  imports: [Card, CommonModule, FormsModule, Button, Input, Calendar, ReactiveFormsModule],
  templateUrl: './professional-add.html',
  styleUrl: './professional-add.scss'
})
export class ProfessionalAdd implements OnInit {

  data: any[] = [];

  constructor(private router: Router, private localStorage: LocalStorageService){}

  form = new FormGroup({
    id: new FormControl(''), 
    nombre: new FormControl(''),
    apellido: new FormControl(''),
    fechaNacimiento: new FormControl(''),
    nacionalidad: new FormControl(''),
    tipoDocumento: new FormControl(''),
    numeroDocumento: new FormControl(''),
    correo: new FormControl(''),
    telefono: new FormControl(''),
    telefono2: new FormControl(''),
    ciudad: new FormControl(''),
    distrito: new FormControl(''),
    direccion: new FormControl(''),
  });

  ngOnInit(): void {
    this.data = this.localStorage.getItem<any[]>('data') ?? [];
  }

  atras(){
    this.router.navigate(['']);
  }

  guardar(){
    this.form.controls['id'].setValue(this.generateUniqueId());
    this.data.push(this.form.value);
    this.localStorage.setItem('data', this.data);
    this.atras();
  }

    // genera un string único cada vez
  generateUniqueId(): string {
    return (
      Date.now().toString(36) +          // tiempo actual en base36
      Math.random().toString(36).substring(2, 10) // parte aleatoria
    );
  }
}
