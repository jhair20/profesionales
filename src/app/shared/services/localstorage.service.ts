import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  // guardar valor
  setItem<T>(key: string, value: T): void {
    try {
      const json = JSON.stringify(value);
      localStorage.setItem(key, json);
    } catch (e) {
      console.error('Error al guardar en localStorage', e);
    }
  }

  // obtener valor
  getItem<T>(key: string): T | null {
    try {
      const json = localStorage.getItem(key);
      return json ? JSON.parse(json) as T : null;
    } catch (e) {
      console.error('Error al leer de localStorage', e);
      return null;
    }
  }

  // eliminar clave
  removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  // limpiar todo
  clear(): void {
    localStorage.clear();
  }
}
