import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';
import { Categoria } from './categoria';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

    constructor(private http: HttpClient) {}

  salvar(categoria: Categoria) : Observable<Categoria> {
    return this.http.post<Categoria>('http://3000:localhost/categorias', categoria);
  }

  obterTodas() : Observable<Categoria[]>{
    return this.http.get<Categoria[]>('http://3000:localhost/categorias')
  }
}
