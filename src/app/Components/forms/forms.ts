import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-forms',
  imports: [FormsModule, JsonPipe],
  templateUrl: './forms.html',
  styleUrl: './forms.css'
})
export class Forms {

  studentObj: any = {
    firstName: '',
    lastname: '',
    userName: '',
    city: '',
    state: '',
    zipCode: '',
    isAcceptTerms: false
  }

  formValue: any;

  onSubmit() {
    debugger;
    this.formValue = this.studentObj;
  }
  resetForm() {
    this.studentObj = {
      firstName: '',
      lastname: '',
      userName: '',
      city: '',
      state: '',
      zipCode: '',
      isAcceptTerms: false
    }
  }
}
