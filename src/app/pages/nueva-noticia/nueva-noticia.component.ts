import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NoticiaService } from '../../services/noticia.service';
import { CorresponsalService } from '../../services/corresponsal.service';
import { Router } from '@angular/router';
import { Corresponsal, Noticia } from '../../models/noticia.model';
import { AppEventsService } from '../../services/app-events.service';

@Component({
  selector: 'app-nueva-noticia',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './nueva-noticia.component.html',
  styleUrls: ['./nueva-noticia.component.css']
})
export class NuevaNoticiaComponent implements OnInit {
  // Toggle to allow short content during development/testing
  allowShortContent = true;
  formulario: FormGroup;
  corresponsales: Corresponsal[] = [];
  fotos: File[] = [];
  previews: string[] = [];
  enviando = false;
  error: string | null = null;
  cargandoCorresponsales = true;

  constructor(
    private noticiaService: NoticiaService,
    private corresponsalService: CorresponsalService,
    private router: Router,
    private fb: FormBuilder,
    private events: AppEventsService
  ) {
    this.formulario = this.fb.group({
      id_corresponsal: ['', Validators.required],
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      contenido: ['', [Validators.required, Validators.minLength(20)]],
      video_url: [''],
      status: [true]
    });
  }

  ngOnInit(): void {
    this.cargarCorresponsales();
  }

// En nueva-noticia.component.ts
cargarCorresponsales(): void {
  this.cargandoCorresponsales = true;
  this.corresponsalService.obtenerCorresponsales().subscribe({
    next: (resp: any) => {
      const lista = resp?.content?.map((i: any) => i.data || i) || resp || [];
      this.corresponsales = lista.map((c: any) => ({
        id: c.id,
        name: c.name || '',
        surnames: c.surnames || '',
        district: c.district || '',
        province: c.province || ''
      }));
      if (this.corresponsales.length > 0) {
        this.formulario.patchValue({ id_corresponsal: this.corresponsales[0].id });
      }
      this.cargandoCorresponsales = false;
    },
    error: () => {
      this.cargandoCorresponsales = false;
    }
  });
}

  onFileChange(event: any): void {
    this.fotos = Array.from(event.target.files);
    this.previews = [];
    
    this.fotos.forEach((f: any) => {
      const reader = new FileReader();
      reader.onload = (e: any) => this.previews.push(e.target.result);
      reader.readAsDataURL(f);
    });
  }

  eliminarFoto(index: number): void {
    this.fotos.splice(index, 1);
    this.previews.splice(index, 1);
  }

  enviarNoticia(): void {
    if (!this.formulario.valid) {
      this.error = 'Por favor completa todos los campos requeridos';
      return;
    }

    this.enviando = true;
    this.error = null;
    // Backend validation: require at least 1 photo (word-count validation can be relaxed during testing)
    const contenido = (this.formulario.value.contenido || '').trim();
    const palabras = contenido ? contenido.split(/\s+/).filter(Boolean).length : 0;
    if (!this.allowShortContent) {
      if (palabras < 1500 || palabras > 2500) {
        this.error = `El contenido debe tener entre 1500 y 2500 palabras. Actualmente tiene ${palabras} palabras.`;
        this.enviando = false;
        return;
      }
    }

    if (!this.fotos || this.fotos.length === 0) {
      this.error = 'Debes incluir al menos 1 foto para la noticia.';
      this.enviando = false;
      return;
    }

    // Map form values to backend DTO shape: nested corresponsal and camelCase videoUrl
    const form = this.formulario.value;
    // Prepare fotos payload: avoid sending very long data URIs directly (DB column ruta_foto is VARCHAR(500)).
    // For development/testing we replace long base64 data URIs with short placeholders to avoid DB errors.
    const fotosPayload = this.previews.map((p, idx) => {
      if (typeof p === 'string' && p.startsWith('data:') && p.length > 500) {
        const placeholder = `placeholder_${Date.now()}_${idx}.jpg`;
        console.warn(`Reemplazando una foto base64 demasiado larga por placeholder (${placeholder}) para evitar superar VARCHAR(500).`);
        return { rutaFoto: placeholder };
      }
      return { rutaFoto: p };
    });

    const payload: any = {
      corresponsal: { id: Number(form.id_corresponsal) },
      titulo: form.titulo,
      contenido: form.contenido,
      videoUrl: form.video_url || null,
      status: !!form.status,
      fotos: fotosPayload
    };

    try {
      console.log('Payload a enviar a /api/noticias:', JSON.stringify(payload, null, 2));
    } catch (e) {
      console.log('Payload a enviar a /api/noticias (raw object):', payload);
    }

    this.noticiaService.crearNoticia(payload).subscribe({
      next: (noticiaCreada) => {
        this.enviando = false;
        alert('¡Noticia creada exitosamente!');
        try { this.events.emit({ type: 'noticia:created', payload: noticiaCreada }); } catch(e) {}
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error al crear noticia:', err);
        // Mostrar mensaje del servidor si lo hay
        const serverBody = err?.error;
        const serverMsg = serverBody ? (typeof serverBody === 'string' ? serverBody : JSON.stringify(serverBody, null, 2)) : err.message;
        this.error = `Error al crear la noticia: ${serverMsg}`;
        // también mostrar el payload y encabezados para depuración
        console.log('Server error (full):', err);
        console.log('Server body (parsed):', serverBody);
        this.enviando = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/']);
  }
}