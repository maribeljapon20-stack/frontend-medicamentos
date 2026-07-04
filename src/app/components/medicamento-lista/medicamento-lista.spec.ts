import { Component, OnInit } from '@angular/core';
import { MedicamentoService } from '../../services/medicamento';

@Component({
  selector: 'app-medicamento-lista',
  templateUrl: './medicamento-lista.component.html',
  styleUrls: ['./medicamento-lista.component.css']
})
export class MedicamentoListaComponent implements OnInit {
  medicamentos: any[] = [];
  nuevoMedicamento: any = { nombre: '', precio: 0, stock: 0 };
  editando: any = null;

  constructor(private medicamentoService: MedicamentoService) {}

  ngOnInit(): void {
    this.cargarMedicamentos();
  }

  cargarMedicamentos(): void {
    this.medicamentoService.getMedicamentos().subscribe({
      next: (data) => this.medicamentos = data,
      error: () => alert('Error al cargar medicamentos. ¿Backend corriendo?')
    });
  }

  crearMedicamento(): void {
    this.medicamentoService.createMedicamento(this.nuevoMedicamento).subscribe({
      next: () => {
        this.cargarMedicamentos();
        this.nuevoMedicamento = { nombre: '', precio: 0, stock: 0 };
        alert('Medicamento creado');
      },
      error: () => alert('Error al crear')
    });
  }

  eliminarMedicamento(id: number): void {
    if (confirm('¿Eliminar?')) {
      this.medicamentoService.deleteMedicamento(id).subscribe({
        next: () => {
          this.cargarMedicamentos();
          alert('Eliminado');
        },
        error: () => alert('Error al eliminar')
      });
    }
  }

  iniciarEdicion(med: any): void {
    this.editando = { ...med };
  }

  actualizarMedicamento(): void {
    this.medicamentoService.updateMedicamento(this.editando.id, this.editando).subscribe({
      next: () => {
        this.cargarMedicamentos();
        this.editando = null;
        alert('Actualizado');
      },
      error: () => alert('Error al actualizar')
    });
  }

  cancelarEdicion(): void {
    this.editando = null;
  }
}