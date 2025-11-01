import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-directive',
  imports: [CommonModule, FormsModule],
  templateUrl: './directive.html',
  styleUrl: './directive.css'
})
export class Directive {

  IsDiv1Visible: boolean = true;

  IsDiv2Visible: boolean = true;

  num1: string = '';
  num2: string = '';

  IsActive: boolean = false;

  SelectedState: string = '';

  constructor(private router: Router) {

  }

  CityArray: string[] = ["Mumbai", "Bangalore", "Noida", "Kolkata"];

  StudentList: any[] = [
    { stuId: 1, name: 'Suraj', city: 'Mumbai', isActive: false },
    { stuId: 2, name: 'Suman', city: 'Bangalore', isActive: false },
    { stuId: 3, name: 'Raghu', city: 'Noida', isActive: true }
  ];

  ShowDiv1() {
    this.IsDiv1Visible = true;
  }
  HideDiv1() {
    this.IsDiv1Visible = false;
  }

  ToggleDiv2() {
    this.IsDiv2Visible = !this.IsDiv2Visible;
  }

  navigateToAtribute() {
    this.router.navigateByUrl("/atribute-directive");
  }
}
