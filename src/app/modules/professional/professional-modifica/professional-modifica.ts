import { Component, OnInit } from '@angular/core';
import { Card } from "../../../shared/components/atoms/card/card";
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Button } from "../../../shared/components/atoms/button/button";
import { Input } from "../../../shared/components/atoms/input/input";
import { Calendar } from "../../../shared/components/atoms/calendar/calendar";
import { ActivatedRoute, Router } from '@angular/router';
import { LocalStorageService } from '../../../shared/services/localstorage.service';

@Component({
  selector: 'app-professional-modifica',
  imports: [Card, CommonModule, FormsModule, Button, Input, Calendar, ReactiveFormsModule],
  templateUrl: './professional-modifica.html',
  styleUrl: './professional-modifica.scss'
})
export class ProfessionalModifica implements OnInit {
  data: any[] = [];

  constructor(private router: Router, private localStorage: LocalStorageService, private activatedRoute: ActivatedRoute){}

  form = new FormGroup({
    id: new FormControl(''), 
    nombre: new FormControl(''),
    apellido: new FormControl(''),
    fechaNacimiento: new FormControl(),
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
    let id =  this.activatedRoute.snapshot.paramMap.get('id');
    console.log(id);
    this.data = this.localStorage.getItem<any[]>('data') ?? [];
    console.log(this.data);
    let modifica = this.data.find( s => s.id == id);
    console.log(modifica);
    this.form.patchValue({
      id: modifica.id, 
      nombre: modifica.nombre, 
      apellido: modifica.apellido, 
      fechaNacimiento: new Date(modifica.fechaNacimiento), 
      nacionalidad: modifica.nacionalidad, 
      tipoDocumento: modifica.tipoDocumento, 
      numeroDocumento: modifica.numeroDocumento, 
      correo: modifica.correo, 
      telefono: modifica.telefono, 
      telefono2: modifica.telefono2, 
      ciudad: modifica.ciudad, 
      distrito: modifica.distrito, 
      direccion: modifica.direccion, 
    });
  }

  atras(){
    this.router.navigate(['']);
  }

  modificar(){
    let id =  this.activatedRoute.snapshot.paramMap.get('id');
    this.data = this.localStorage.getItem<any[]>('data') ?? [];
    let modifica = this.data.find( s => s.id == id);
    Object.assign(modifica, this.form.value);
    console.log(modifica, ' this.form.value;')
    this.localStorage.setItem('data', this.data);
    this.atras();
  }
}
