import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-juego-numeros',
  imports: [CommonModule, RouterLink],
  templateUrl: './juego-numeros.html',
  styleUrl: './juego-numeros.css',
})
export class JuegoNumeros {
  // Variables convertidas a Signals (tal cual el tutorial)
  numeroActual = signal<number>(0);
  mensaje = signal<string>('🎲 Presiona el botón para empezar');
  intentos = signal<number>(0);
  haGanado = signal<boolean>(false);

  // Signal computado para el estado/mensaje del juego
  estadoJuego = computed<string>(() => {
    if (this.haGanado()) {
      return '¡Genial! Obtuviste el 7 🎉';
    }
    if (this.numeroActual() === 0) {
      return this.mensaje();
    }
    return 'Sigue intentando…';
  });

  // Effect simple para observar cambios (ejemplo del tutorial)
  private monitor = effect(() => {
    console.log(`Intentos: ${this.intentos()}, Último: ${this.numeroActual()}, Ganó: ${this.haGanado()}`);
  });

  generarNumero() {
    if (this.haGanado()) return; // no generar más si ya ganó
    const n = Math.floor(Math.random() * 10) + 1; // 1..10
    this.numeroActual.set(n);
    this.intentos.update((i) => i + 1);
    this.haGanado.set(n === 7);
  }

  reiniciar() {
    this.numeroActual.set(0);
    this.intentos.set(0);
    this.haGanado.set(false);
    this.mensaje.set('🎲 Presiona el botón para empezar');
  }
}
