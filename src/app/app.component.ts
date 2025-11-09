import { Component } from '@angular/core';
import {  RouterOutlet } from '@angular/router';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
   tiempo: number = 0;
  miObservable!: Observable<number>;
  subscripcion!: Subscription;
  corriendo: boolean = false;


   constructor() {
    this.miObservable = new Observable<number>(observer => {
      let contador = 0;


      const intervalo = setInterval(() => {
        contador++;
        observer.next(contador);
      }, 1000);

       return () => {
        clearInterval(intervalo);
      };
    });
}

  empezar() {
      if (!this.corriendo) {
        this.corriendo = true;
        this.subscripcion = this.miObservable.subscribe(valor => {
          this.tiempo = valor;
        });
      }
    }


     reiniciar() {
    this.tiempo = 0;
    this.corriendo = false;
    if (this.subscripcion) {
      this.subscripcion.unsubscribe();
    }
  }
}