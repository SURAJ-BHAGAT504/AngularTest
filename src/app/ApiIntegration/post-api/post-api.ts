import { Component, Inject, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../Service/api';

@Component({
  selector: 'app-post-api',
  imports: [FormsModule],
  templateUrl: './post-api.html',
  styleUrl: './post-api.css'
})
export class PostApi {

  deptObj: any = {
    "departmentId": 0,
    "departmentName": "",
    "departmentLogo": ""
  }

  userService = inject(Api);

  onSave() {
    this.userService.createUser(this.deptObj).subscribe((res: any) => {
      if (res.result) {
        alert("User Created Successfull");
      }
      else {
        alert(res.message);
      }
    });
  }
}
