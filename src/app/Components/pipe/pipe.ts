import { AsyncPipe, DatePipe, JsonPipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { interval, map, Observable } from 'rxjs';
import { CustomPipePipe } from '../../Pipe/custom-pipe-pipe';

@Component({
  selector: 'app-pipe',
  imports: [UpperCasePipe, LowerCasePipe, TitleCasePipe, DatePipe, JsonPipe, AsyncPipe, CustomPipePipe],
  templateUrl: './pipe.html',
  styleUrl: './pipe.css'
})
export class Pipe {

  firstname: string = "this is a demo session";
  lastName: string = "ANGULAR";
  currentDate: Date = new Date();

  CurrentTime: Observable<Date> = new Observable<Date>;

  student: any = {
    name: 'Suraj Bhagat',
    city: 'Noida',
    empId: 243
  }
  student1: any = {
    name: 'Suraj Bhagat',
    city: '',
    empId: 243
  }

  constructor() {
    this.CurrentTime = interval(1000).pipe(map(() => new Date()));
  }
}
