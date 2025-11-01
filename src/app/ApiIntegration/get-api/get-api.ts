import { Component, inject } from '@angular/core';
import { Api } from '../../Service/api';
import { Alert } from "../../ReusableComponent/alert/alert";
import { MyButton } from '../../ReusableComponent/my-button/my-button';

@Component({
  selector: 'app-get-api',
  imports: [Alert, MyButton],
  templateUrl: './get-api.html',
  styleUrl: './get-api.css'
})
export class GetApi {

  userList: any[] = [];
  customerList: any[] = [];

  // private http = inject(HttpClient);
  constructor(private userService: Api) {

  }

  getAllUser() {
    this.userService.getAllUser().subscribe((res: any) => {
      this.userList = res;
    });
  }

  click(data: any) {
    alert(data);
  }

  // getAllCustomer() {
  //   this.http.get("https://projectapi.gerasim.in/api/RealEstate/GetAllCustomers").subscribe((res: any) => {
  //     this.customerList = res.data;
  //   })
  // }
}
