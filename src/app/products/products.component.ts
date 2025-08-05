import { Component, Input } from '@angular/core';
import { Product } from '../app.component';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  @Input() productData: Product[] = [];
  productColumns= [
    {columnDef:'id', header:'Product ID', cell:(row: any)=>row.id},
    {columnDef:'name', header:'Product Name', cell:(row: any)=>row.product_name},
    {columnDef:'desc', header:'Product Description', cell:(row: any)=>row.desc},
    {columnDef:'type', header:'Product Type', cell:(row: any)=>row.product_type},
    {columnDef:'price', header:'Product Price', cell:(row: any)=>row.price},
  ]
}
