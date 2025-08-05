import { Component, Input } from '@angular/core';
import { User } from '../app.component';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {
  @Input() userData: User[] = [];
  userColumns= [
    {columnDef:'id', header:'User ID', cell:(row: any)=>row.user_id},
    {columnDef:'name', header:'User Name', cell:(row: any)=>row.user_name},
    {columnDef:'phNo', header:'Phone No.', cell:(row: any)=>row.phNo},
    {columnDef:'address', header:'User Address', cell:(row: any)=>row.address},
    {columnDef:'cartValue', header:'Cart Value Price', cell:(row: any)=>row.price},
  ]
}
