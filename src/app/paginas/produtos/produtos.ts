import { Component } from '@angular/core';

@Component({
  selector: 'app-produtos',
  imports: [],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css',
})
export class Produtos {
  //atributos
  contador: number = 0;
  valorAtual: string = "";
  valorSalvo: string = "";
  isMouseOver: boolean = false;

  // Função para incrementar o contador
  incrementar() {
    this.contador++;
  }

  // Função com Parâmetro
  onKeyUp(event: any){
    this.valorAtual = event.target.value;
  }

  //Salvar
  salvarValor(valor:string){
    this.valorSalvo = valor;
  }

  // Alternar
  alternarDestaque(){
    this.isMouseOver = !this.isMouseOver; // inverte valor booleana
  }

}