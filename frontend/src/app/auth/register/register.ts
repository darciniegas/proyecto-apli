import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
  nombre: ['', Validators.required],
  apellido: ['', Validators.required],
  correo: ['', [Validators.required, Validators.email]],
  password: ['', [Validators.required, Validators.minLength(6)]],
  rol: ['USUARIO'],
});

  registrar() {

    console.log('Entró al registrar');

    if (this.form.invalid) {

      console.log('Formulario inválido');
      console.log(this.form.value);

      this.form.markAllAsTouched();
      return;

    }

    console.log('Enviando datos...', this.form.value);

    this.authService.register(this.form.value as any).subscribe({

      next: (resp) => {

        console.log('Respuesta del servidor:', resp);

        alert('Usuario registrado correctamente');

        this.form.reset({
          rol: 'USUARIO'
        });

        this.router.navigate(['/usuarios']);

      },

      error: (err) => {

        console.error('Error al registrar:', err);

        alert('No fue posible registrar el usuario');

      }

    });

  }

}