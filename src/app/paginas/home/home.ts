import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // Declaração de atributo
  nome: string = "Laura❤️";
  // Interpolação: {{nome}}
  imgUrl: string = "https://i.pinimg.com/webp85/1200x/c5/fd/91/c5fd91b29eeaa2e586f4a189c6b21084.webp";
  // Property binding []
  botaoStatus: boolean = false;
  // Property binding []

  //Style e Class Binding =: alteração de Classe e Style via Data Binding
  classeAlerta: string = "alert-success";
}
