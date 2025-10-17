

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, map, switchMap } from 'rxjs'; 

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  private apiUrl = 'https://pokeapi.co/api/v2/pokemon?limit=10';

  constructor(private http: HttpClient) { }

  getPokemonList() {
    return this.http.get<any>(this.apiUrl).pipe(
      // 2. Usamos switchMap para encadenar observables
      switchMap(response => {
        // Obtenemos el array de pokémon (con 'name' y 'url')
        const pokemonRequests = response.results.map((pokemon: any) => {
          // Por cada pokémon, hacemos una nueva petición a su URL de detalle
          return this.http.get<any>(pokemon.url).pipe(
            // 3. Usamos map para transformar la respuesta y quedarnos solo con lo que necesitamos
            map(details => {
               const safeImageUrl = 
                details.sprites.other['official-artwork']?.front_default ||
                details.sprites.front_default ||
                'assets/placeholder.png'; // Usar una imagen de marcador de posición si es necesario

              return {
                name: details.name,
                // La imagen está en sprites -> other -> official-artwork -> front_default
                imageUrl: details.sprites.other['official-artwork'].front_default,
                id: details.id,
                types: details.types.map((t: any) => t.type.name) // Extraemos los nombres de los tipos
              };
            })
          );
        });
        // 4. forkJoin ejecuta todas las peticiones en paralelo y emite un solo valor (un array con todos los resultados) cuando todas se completan
        return forkJoin(pokemonRequests);
      })
    );
  }
}