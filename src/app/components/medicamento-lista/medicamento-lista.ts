import { Component, OnInit } from '@angular/core';
import { MedicamentoService } from '../../services/medicamento';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-medicamento-lista',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './medicamento-lista.html',
  styleUrls: ['./medicamento-lista.css']
})
export class MedicamentoListaComponent implements OnInit {
  medicamentos: any[] = [];
  nuevoMedicamento: any = { nombre: '', laboratorio: '', precio: 0, stock: 0 };
  editando: any = null;

  constructor(private medicamentoService: MedicamentoService) {}

  ngOnInit(): void {
    this.cargarMedicamentos();
  }

  cargarMedicamentos(): void {
    this.medicamentoService.getMedicamentos().subscribe({
      next: (data) => this.medicamentos = data,
      error: () => alert('Error al cargar medicamentos')
    });
  }

  crearMedicamento(): void {
    const medicamento = {
      nombre: this.nuevoMedicamento.nombre,
      laboratorio: this.nuevoMedicamento.laboratorio,
      precio: this.nuevoMedicamento.precio,
      stock: this.nuevoMedicamento.stock
    };
    
    this.medicamentoService.createMedicamento(medicamento).subscribe({
      next: () => {
        this.cargarMedicamentos();
        this.nuevoMedicamento = { nombre: '', laboratorio: '', precio: 0, stock: 0 };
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
    const medicamento = {
      nombre: this.editando.nombre,
      laboratorio: this.editando.laboratorio,
      precio: this.editando.precio,
      stock: this.editando.stock
    };
    
    this.medicamentoService.updateMedicamento(this.editando.id, medicamento).subscribe({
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