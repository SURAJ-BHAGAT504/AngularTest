import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-atribute-directive',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './atribute-directive.html',
  styleUrl: './atribute-directive.css'
})
export class AtributeDirective {

  Div1BgColor:string='';

  isDiv2Active:boolean=false;

  isCheck:boolean=false;

  num1:string='';
  num2:string='';

  CustomeStyle:any={
    'color':'white',
    'background-color':'red',
    'width':'200px',
    'height':'200px',
    'border-radius':'50%'
  }

  StudentList:any[]=[
    {stuId:1, totalmarks:23, name:'Suraj',city:'Mumbai',isActive:false},
    {stuId:2, totalmarks:53, name:'Suman',city:'Bangalore',isActive:false},
    {stuId:3, totalmarks:98, name:'Raghu',city:'Noida',isActive:true}
  ];

  AddRedClass(){
    this.Div1BgColor='bg-danger';
  }
  AddBlueClass(){
    this.Div1BgColor='bg-primary';
  }
  toggleDiv2Class(){
    this.isDiv2Active=!this.isDiv2Active;
  }
}
