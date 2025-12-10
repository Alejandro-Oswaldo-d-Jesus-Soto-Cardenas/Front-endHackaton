// src/app/pages/corresponsales/corresponsales.component.ts
import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CorresponsalService } from '../../services/corresponsal.service';
import { UbigeoService } from '../../services/ubigeo.service';
import { Corresponsal } from '../../models/corresponsal.model';
import { Ubigeo } from '../../models/ubigeo.model';

@Component({
  selector: 'app-corresponsales',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './corresponsales.component.html',
  styleUrls: ['./corresponsales.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CorresponsalesComponent implements OnInit {

  corresponsales: Corresponsal[] = [];
  ubigeos: Ubigeo[] = [];

  departamentos: string[] = [];
  provincias: string[] = [];
  distritos: string[] = [];

  cargando = true;
  error: string | null = null;
  mostrarModal = false;
  modoEdicion = false;
  enviandoFormulario = false;

  formulario: FormGroup;

  constructor(
    private fb: FormBuilder,
    private corresponsalService: CorresponsalService,
    private ubigeoService: UbigeoService,
    private cdr: ChangeDetectorRef
  ) {
    this.formulario = this.fb.group({
      id: [null],
      name: ['', [Validators.required, Validators.minLength(2)]],
      surnames: ['', [Validators.required, Validators.minLength(2)]],
      id_doc: ['', [Validators.required, Validators.pattern(/^\d{8,15}$/)]],
      department: ['', Validators.required],
      province: ['', Validators.required],
      district: ['', Validators.required],
      locality: ['', Validators.required],
      status: [true]
    });

    this.formulario.get('province')?.disable();
    this.formulario.get('district')?.disable();
  }

  ngOnInit(): void {
    this.cargarUbigeos();
  }

  cargarUbigeos(): void {
    this.ubigeoService.obtenerUbigeos().subscribe({
      next: (data) => {
        this.ubigeos = data;
        this.departamentos = [...new Set(data.map(u => u.departamento))].sort();
        this.cargarCorresponsales();
      }
    });
  }

  cargarCorresponsales(): void {
    this.cargando = true;
    this.corresponsalService.obtenerCorresponsales().subscribe({
      next: (resp: any) => {
        const lista = resp?.content?.map((i: any) => i.data || i) || resp || [];
        this.corresponsales = lista.map((c: any) => ({
          id: c.id,
          name: c.name || '',
          surnames: c.surnames || '',
          id_doc: c.id_doc || c.idDoc || '',
          country: c.country || 'Perú',
          department: c.department || '',
          province: c.province || '',
          district: c.district || '',
          locality: c.locality || '',
          status: c.status === true || c.status === 1
        }));
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'Error al cargar corresponsales';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  onDepartamentoChange(): void {
    const dept = this.formulario.get('department')?.value;
    this.provincias = dept
      ? [...new Set(this.ubigeos.filter(u => u.departamento === dept).map(u => u.provincia))].sort()
      : [];

    this.formulario.patchValue({ province: '', district: '' });
    dept ? this.formulario.get('province')?.enable() : this.formulario.get('province')?.disable();
    this.formulario.get('district')?.disable();
    this.distritos = [];
  }

  onProvinciaChange(): void {
    const dept = this.formulario.get('department')?.value;
    const prov = this.formulario.get('province')?.value;

    this.distritos = dept && prov
      ? this.ubigeos.filter(u => u.departamento === dept && u.provincia === prov).map(u => u.distrito).sort()
      : [];

    this.formulario.patchValue({ district: '' });
    prov ? this.formulario.get('district')?.enable() : this.formulario.get('district')?.disable();
  }

  abrirModalNuevo(): void {
    this.modoEdicion = false;
    this.formulario.reset({ status: true });
    this.provincias = [];
    this.distritos = [];
    this.formulario.get('province')?.disable();
    this.formulario.get('district')?.disable();
    this.mostrarModal = true;
  }

  abrirModalEdicion(c: Corresponsal): void {
    this.modoEdicion = true;
    this.formulario.patchValue({
      id: c.id,
      name: c.name,
      surnames: c.surnames,
      id_doc: c.id_doc,           // ← EL DNI SIEMPRE SE CARGA
      department: c.department,
      province: c.province,
      district: c.district,
      locality: c.locality,
      status: c.status
    });
    this.onDepartamentoChange();
    setTimeout(() => this.onProvinciaChange(), 10);
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.formulario.reset();
    this.provincias = [];
    this.distritos = [];
    this.formulario.get('province')?.disable();
    this.formulario.get('district')?.disable();
  }

  // AVATARES CON COLOR E INICIALES
  getRandomColor(id: number | undefined): string {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b', '#fa709a', '#a8edea', '#fed6e3'];
    const safeId = id ?? Math.floor(Math.random() * colors.length);
    return colors[safeId % colors.length];
  }

  getInitials(name: string, surnames: string): string {
    const n = (name || '').trim().charAt(0).toUpperCase();
    const s = (surnames || '').trim().charAt(0).toUpperCase();
    return n + s || '??';
  }

  // GUARDAR SIN BORRAR EL DNI NUNCA
  guardarCorresponsal(): void {
    if (!this.formulario.valid) return;

    this.enviandoFormulario = true;
    const datos = this.formulario.value;

    const payload = {
      name: datos.name.trim(),
      surnames: datos.surnames.trim(),
      idDoc: datos.id_doc,           // ← CON D MAYÚSCULA → TU BACKEND LO ACEPTA
      country: 'Perú',
      department: datos.department,
      province: datos.province,
      district: datos.district,
      locality: datos.locality.trim(),
      status: datos.status
    };

    const accion = this.modoEdicion && datos.id
      ? this.corresponsalService.actualizarCorresponsal(datos.id, payload)
      : this.corresponsalService.crearCorresponsal(payload);

    accion.subscribe({
      next: (nuevo: Corresponsal) => {
        if (this.modoEdicion) {
          const index = this.corresponsales.findIndex(c => c.id === datos.id);
          if (index !== -1) {
            this.corresponsales[index] = nuevo;
            this.corresponsales = [...this.corresponsales];
          }
          this.mostrarToast('Corresponsal actualizado', 'success');
        } else {
          this.corresponsales = [nuevo, ...this.corresponsales];
          this.mostrarToast('Corresponsal creado', 'success');
        }
        this.enviandoFormulario = false;
        this.cerrarModal();
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error:', err);
        this.enviandoFormulario = false;
        this.mostrarToast(err.error?.message || 'Error al guardar', 'danger');
        this.cdr.markForCheck();
      }
    });
  }

  cambiarStatus(c: Corresponsal): void {
    const nuevo = !c.status;
    const servicio = nuevo
      ? this.corresponsalService.activarCorresponsal(c.id!)
      : this.corresponsalService.desactivarCorresponsal(c.id!);

    servicio.subscribe({
      next: () => {
        c.status = nuevo;
        this.corresponsales = [...this.corresponsales];
        this.mostrarToast(nuevo ? 'Activado' : 'Desactivado', nuevo ? 'success' : 'warning');
        this.cdr.markForCheck();
      },
      error: () => {
        this.mostrarToast('Error al cambiar estado', 'danger');
        this.cdr.markForCheck();
      }
    });
  }

  mostrarToast(mensaje: string, tipo: 'success' | 'danger' | 'warning' = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast-custom toast-${tipo} show`;
    toast.innerHTML = `
      <div class="d-flex align-items-center p-3 rounded">
        <strong>${mensaje}</strong>
        <button type="button" class="btn-close btn-close-white ms-auto"></button>
      </div>
    `;
    document.body.appendChild(toast);
    toast.querySelector('button')?.addEventListener('click', () => toast.remove());
    setTimeout(() => toast.remove(), 4000);
  }

  generarReporte(): void {
    this.mostrarToast('Reporte en desarrollo', 'warning');
  }
}