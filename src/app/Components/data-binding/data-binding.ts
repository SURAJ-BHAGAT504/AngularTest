import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {

  CourseName: string="Angular";
  InputType="checkbox";
  MyClassName:string="bg-primary";
  RollNumber:number=123;
  IsIndian:Boolean=true;
  CurrentDate:Date=new Date();
  StateName:string="Arunachal Pradesh";

  constructor() {

  }

  ShowAlert(message:string){
    alert(message);
  }

  ChangeCourseName(){
    this.CourseName="React";
  }
}
