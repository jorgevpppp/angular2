import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Factura{
   calcularTotal(a: number, b: number): number {
    return a * b;
}
}