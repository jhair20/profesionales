import { CommonModule } from '@angular/common';
import { Component, input, OnInit, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { SelectModule } from 'primeng/select';
import { Table, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { MenuItem } from 'primeng/api';
import { SplitButton } from "primeng/splitbutton";

@Component({
  selector: 'app-table',
  imports: [TableModule, TagModule, IconFieldModule, InputTextModule, InputIconModule, MultiSelectModule, SelectModule, FormsModule, CommonModule, SplitButton],
  templateUrl: './table.html',
  styleUrl: './table.scss'
})
export class TableComponent implements OnInit {

  data = input<any[]>();
  editar = output();
  borrar = output();
  loading: boolean = true;

  selectedCustomer: any;

  rowActions: MenuItem[] = [
    {
      label: 'Editar',
      icon: 'pi pi-pencil',
      command: () => this.onAction('editar')
    },
    {
      label: 'Eliminar',
      icon: 'pi pi-trash',
      command: () => this.onAction('borrar')
    }
  ];

  constructor() { }

  ngOnInit() {
    this.loading = false;
  }

  clear(table: Table) {
    table.clear();
  }

  onAction(action: string) {
    if (!this.selectedCustomer) return;

    if (action === 'editar') {
      this.editar.emit(this.selectedCustomer);
    }

    if (action === 'borrar') {
      this.borrar.emit(this.selectedCustomer);
    }
  }

}

