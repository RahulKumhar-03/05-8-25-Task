import { AfterViewInit, Component, Input, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { User } from 'src/app/app.component';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements AfterViewInit{
  @Input() data: any[] = [];
  @Input() columns: {columnDef: string, header:string, cell: (row:any)=>string}[] = []

  dataSource = new MatTableDataSource()
  displayedColumns():string[]{
    return this.columns.map((c)=>c.columnDef)
  }
  
  @ViewChild('paginator') paginator!: MatPaginator;
  ngAfterViewInit(){
    this.dataSource.data = this.data
    this.dataSource.paginator = this.paginator
  }
}
