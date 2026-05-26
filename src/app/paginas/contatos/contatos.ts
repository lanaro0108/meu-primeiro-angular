import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contatos',
  imports: [CommonModule, FormsModule],
  templateUrl: './contatos.html',
  styleUrl: './contatos.css',
})
export class Contatos {
  email: string = '';
  nome: string = '';
  telefone: string = '';
  exibirCard: boolean = false;

  mostrarCard() {
    this.exibirCard = true;
  }
}

