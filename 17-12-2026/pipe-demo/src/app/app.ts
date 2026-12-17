// import {
//   UpperCasePipe,
//   LowerCasePipe,
//   TitleCasePipe,
//   CurrencyPipe,
//   DatePipe,
//   DecimalPipe,
//   PercentPipe,
//   JsonPipe,
//   SlicePipe
// } from '@angular/common';
import { MaskPipe } from './mask-pipe';
import { Component } from '@angular/core';
import { EmployeePipe } from './employee-pipe';
import { FileSizeConversionPipe } from './file-size-conversion-pipe';
import { DiscountPipe } from './discount-pipe';

@Component({
  selector: 'app-root',
  imports: [
    MaskPipe,
    EmployeePipe,
    FileSizeConversionPipe,
    DiscountPipe
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  phoneNumber = '1234567890';

  policyNumber = '7771234567';

  accountNumber = '67676767676767';

  marks = 85;

  fileSize = 1048576; // 1 MB in bytes

  price = 100;
}