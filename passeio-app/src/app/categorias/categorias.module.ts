import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms'

import { CategoriasRoutingModule } from './categorias-routing.module';
import { CategoriaComponent } from './categoria/categoria.component';
import { HttpClient } from '@angular/common/http';
import { Categoria } from './categoria';
import { Observable } from 'rxjs';


@NgModule({
  declarations: [
    CategoriaComponent
  ],
  imports: [
    CommonModule,
    CategoriasRoutingModule,
    ReactiveFormsModule
  ]
})
export class CategoriasModule {
  constructor(private http: HttpClient) {}

  salvar(categoria: Categoria) : Observable<Categoria> {
    return this.http.post<Categoria>('http://3000:localhost/categorias', categoria);
  }

  obterTodas() : Observable<Categoria[]>{
    return this.http.get<Categoria>('http://3000:localhost/categorias')
  }
  
 }
