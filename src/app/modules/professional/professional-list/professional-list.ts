import { Component, OnInit } from '@angular/core';
import { TableComponent } from "../../../shared/components/molecules/table/table";
import { Button } from "../../../shared/components/atoms/button/button";
import { Router } from '@angular/router';
import { LocalStorageService } from '../../../shared/services/localstorage.service';

@Component({
  selector: 'app-professional-list',
  imports: [TableComponent, Button],
  templateUrl: './professional-list.html',
  styleUrl: './professional-list.scss'
})
export class ProfessionalList implements OnInit {

  data: any[] = [];

  constructor(private router: Router, private localStorage: LocalStorageService){}

  ngOnInit(): void {
    this.data = this.localStorage.getItem<any[]>('data') ?? [];
  }

  agregar(){
    this.router.navigate(['/agregar']);
  }

  borrar(data: any){
    this.data = this.localStorage.getItem<any[]>('data') ?? [];
    this.data = this.data.filter( s => s.id != data.id);
    this.localStorage.setItem('data', this.data);
  }

  editar(data: any){
    this.router.navigate(['/modificar/' + data.id]);
  }
}

