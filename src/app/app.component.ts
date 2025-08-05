import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = '05-8-25-Task';
  productsArray: Product[] = [
    {id: 1, product_name: 'Laptop', price: 40000, desc:'32GB Ram, 1TB SSD Storage', product_type:'Electronics'},
    {id: 2, product_name: 'Mobile', price: 20000, desc:'16GB Ram, 256GB Storage', product_type:'Electronics'},
    {id: 3, product_name: 'TV', price: 30000, desc:'HDR Resolution, Smart TV', product_type:'Electronics'},
    {id: 4, product_name: 'Toys', price: 2000, desc:'Children Friendly, Good Quality Plastic', product_type:'Sports'},
    {id: 5, product_name: 'Fruits', price: 1000, desc:'Fresh, fine quality', product_type:'Groceries'},
    {id: 6, product_name: 'Cable wires', price:3000, desc:'Hard military grade copper wire', product_type:'Hardware'},
    {id: 7, product_name: 'Vegetables', price: 1500, desc:'Fresh', product_type:'Groceries'},
  ]
  
  userArray: User[] = [
    {user_id: 1, user_name: 'Rahul', address: 'Mumbai', phNo: '+91 3265 72 6973', price:30000},
    {user_id: 2, user_name: 'Soham', address: 'Hyderabad', phNo: '+91 3265 72 6973',price:60000},
    {user_id: 3, user_name: 'Aayush', address: 'Delhi', phNo: '+91 3265 72 6973', price:10000},
    {user_id: 4, user_name: 'Simran', address: 'Punjab', phNo: '+91 3265 72 6973', price:45000},
    {user_id: 5, user_name: 'Akshat', address: 'Chandigarh', phNo: '+91 3265 72 6973', price:20000},
  ]
}

export interface User{
  user_id: number
  user_name: string
  address: string
  phNo: string
  price:number
}
export interface Product{
  id: number
  product_name: string
  price: number
  desc: string
  product_type: string
}
