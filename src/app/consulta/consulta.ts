import { Component,OnInit } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatAnchor, MatButtonModule } from "@angular/material/button";
import { ClienteService } from '../cliente.service';
import { Cliente } from '../cadastro/cliente';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-consulta',
  imports: [
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    MatIconModule,
    MatTableModule,
    FlexLayoutModule,
    FormsModule,
    MatAnchor,
    CommonModule
],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss',
})

export class Consulta implements OnInit {

  listarClientes: Cliente[] = [];
  colunasTable:   string[]  = ["id","nome","cpf","dataNascimento","Email"];

  constructor(private service: ClienteService){

  }

  ngOnInit(){
    this.listarClientes = this.service.pesquisarCliente('')
  }
}
