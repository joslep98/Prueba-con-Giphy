import { Component, OnDestroy, OnInit, signal, ChangeDetectorRef,  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'

})




export class App implements OnInit,OnDestroy {

  static lastQuery: string = '';
  query: string = '';
    gifs: any[] = []; // usamos any[] para evitar problemas de tipado
  private intervalo: any;
  private apiKey: string = 'c4OHAVC8S7dt1yhgf4Pc8vTTK9JVPeR4';

  async obtenerGifs(): Promise<void> {
    try {
      const respuesta = await fetch(
        `https://api.giphy.com/v1/gifs/trending?api_key=${this.apiKey}&limit=6&rating=pg`
      );
      const datos = await respuesta.json();
      this.gifs = datos.data.slice(0, 80); // asignamos directamente
    } catch (error) {
      console.error('Error al obtener los GIFs:', error);
    }
  }
////////////////
constructor(private cdr: ChangeDetectorRef) {}

  protected readonly title = signal('proyecto1');
  placeholders: string[]=[
    'Buscar',
    'Search'
  ];

//  placeholderactual=signal(this.placeholders[0]);
  placeholderactual=this.placeholders[0];
  private index=1;
  private intervaloID: any;

//-------------------------------------------------------------------------------------------------------------------

 async buscarGifs(): Promise<void> {
    if (!this.query.trim()) return;

    try {
      const respuesta = await fetch(
        `https://api.giphy.com/v1/gifs/search?api_key=${this.apiKey}&q=${encodeURIComponent(this.query)}&limit=6&rating=pg`
      );
      const datos = await respuesta.json();
      this.gifs = datos.data; // máximo 6 resultados
      App.lastQuery = this.query;
    } catch (error) {
      console.error('Error al buscar GIFs:', error);
    }
  }

//-------------------------------------------------------------------------------------------------------------------


  ngOnInit() {
    if (this.query && this.query.trim().length > 0) {
    this.buscarGifs(); // relanza la búsqueda del usuario
  } else {
    // si no hay búsqueda previa, usa los GIFs por defecto
    this.obtenerGifs();
  }
    //this.intervalo = setInterval(() => this.obtenerGifs(), 10000);
    this.intervaloID = setInterval(() => {
      this.index=(this.index+1) % this.placeholders.length;
      //this.placeholderactual.set(this.placeholders[this.index]);
      this.placeholderactual=this.placeholders[this.index];
      console.log(this.index);
      this.cdr.detectChanges();
    }, 4000);

  }

  ngOnDestroy() {
    if (this.intervaloID) {
      clearInterval(this.intervaloID);
    }
    if (this.intervalo) {
      clearInterval(this.intervalo);
    }
  }

}
