import { Component } from '@angular/core';
import { Factura } from '../factura';

@Component({
  selector: 'app-component3',
  imports: [],
  templateUrl: './component3.html',
  styleUrl: './component3.css'
})
export class Component3 {
  total: number;
  constructor(private facturaService: Factura) {
    this.total = this.facturaService.calcularTotal(50, 3);
  }
}

