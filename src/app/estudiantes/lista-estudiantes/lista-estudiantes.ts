import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EstudiantesService } from '../../services/estudiantes';
import { IEstudiante } from '../../interfaces/iestudiante';

@Component({
  selector: 'app-lista-estudiantes',
  imports: [FormsModule],
  templateUrl: './lista-estudiantes.html', 
  styleUrl: './lista-estudiantes.css'
})
export class ListaEstudiantes implements OnInit {
  estudiantes: IEstudiante[] = [];
  nuevoEstudiante: IEstudiante = { id: 0, nombre: '', carrera: '', semestre: 1 };

  private readonly estudiantesService = inject(EstudiantesService);

  ngOnInit(): void {
    this.cargarEstudiantes();
  }

  cargarEstudiantes(): void {
    this.estudiantesService.obtenerEstudiantes().subscribe({
      next: (datos) => {
        this.estudiantes = datos;
      },
      error: (err) => console.error("Error al cargar los datos", err)
    });
  }
  guardarEstudiante(): void {
    if (!this.nuevoEstudiante.nombre || !this.nuevoEstudiante.carrera) {
      alert("Por favor, completa los campos de Nombre y Carrera.");
      return;
    }

    this.estudiantesService.crearEstudiante(this.nuevoEstudiante).subscribe({
      next: () => {
        alert("¡Estudiante guardado con éxito!");
        this.cargarEstudiantes();
        this.nuevoEstudiante = { id: 0, nombre: '', carrera: '', semestre: 1 };
      },
      error: (err) => console.error("Error al guardar el estudiante", err)
    });
  }
}