import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './reactive-forms.html',
  styleUrl: './reactive-forms.css'
})
export class ReactiveForms {

  studentForm: FormGroup = new FormGroup({
    firstName: new FormControl("",[Validators.required, Validators.minLength(3)]),
    lastName: new FormControl(""),
    userName: new FormControl("@example123"),
    city: new FormControl(""),
    state: new FormControl(""),
    zipCode: new FormControl(""),
    isAcceptTerms: new FormControl("")
  });

  formValue: any;

  onSubmit() {
    this.formValue = this.studentForm.value;
  }
}
