import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IEstudiante } from '../interfaces/iestudiante';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstudiantesService {

  private readonly http = inject(HttpClient);
  
  ruta: string = "https://localhost:7210/api/Estudiantes";


  obtenerEstudiantes(): Observable<IEstudiante[]> {
    return this.http.get<IEstudiante[]>(this.ruta);
  }

  crearEstudiante(estudiante: IEstudiante): Observable<IEstudiante> {
    return this.http.post<IEstudiante>(this.ruta, estudiante);
  }
}