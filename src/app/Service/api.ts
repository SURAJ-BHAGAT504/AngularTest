import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Api {

  constructor(private htpp: HttpClient) {

  }

  getAllUser() {
    return this.htpp.get("https://jsonplaceholder.typicode.com/users");
  }

  createUser(obj: any) {
    return this.htpp.post("https://jsonplaceholder.typicode.com/posts", obj);
  }
}
