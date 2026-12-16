// import { Component } from '@angular/core';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//     let observable = new Observable<number>(subscriber => {

//       // SetTimeout has TWO parameters, 
//       // first is the callback function and 
//       // second is the time in milliseconds 

//       setTimeout(() => {
//         subscriber.next(10);
//       }, 1000); 
//       setTimeout(() => {
//         subscriber.next(20);
//       }, 2000);

//       setTimeout(() => {
//           subscriber.error('Something went wrong');
//       }, 3000);

//       setTimeout(() => {
//         subscriber.next(40);
//         subscriber.complete();
//       }, 4000);

//     });

//     // observable.subscribe(value => {
//     //   console.log('Received:', value);
//     // });

//     observable.subscribe({

//       next: value => {
//         console.log('Received:', value);
//       },

//       error: err => {
//         console.log('Error:', err);
//       },

//       complete: () => {
//         console.log('Execution completed');
//       }

//     });

//     console.log('Subscription started');

//   }

// }

  // import { Component, signal, OnDestroy } from '@angular/core';
  // import { of, Subscription } from 'rxjs';

  // @Component({
  //   selector: 'app-rxjs-demo',
  //   imports: [],
  //   templateUrl: './rxjs-demo.html',
  //   styleUrl: './rxjs-demo.css'
  // })
  // export class RxjsDemo implements OnDestroy {

  //   counter = signal(0);

  //   subscription?: Subscription;

  //   startObservable() {

  //     this.stopObservable();

  //     let observable = of(10, 20, 30, 40); // next and complete will be called immediately after subscription

  //     this.subscription = observable.subscribe({

  //       next: value => {
  //         console.log(value);
  //         this.counter.set(value);
  //       },

  //       error: err => {
  //         console.log('Error:', err);
  //       },

  //       complete: () => {
  //         console.log('Completed');
  //       }

  //     });

  //   }

  //   stopObservable() {

  //     this.subscription?.unsubscribe();

  //   }

  //   ngOnDestroy() {

  //     this.stopObservable();

  //   }

  // }

// import { Component, signal, OnDestroy } from '@angular/core';
// import { of, from, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo implements OnDestroy {

//   counter = signal(0);

//   subscription?: Subscription;

//   startObservable() {

//   let employees = ['Rahul', 'Priya', 'David', 'Sneha'];

//   let observable = from(employees);

//   observable.subscribe({

//     next: value => console.log(value),

//     complete: () => console.log('Completed')

//   });

// }

//   stopObservable() {

//     this.subscription?.unsubscribe();

//   }

//   ngOnDestroy() {

//     this.stopObservable();

//   }

// }

// import { Component } from '@angular/core';
// import { timer, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   subscription?: Subscription;

//   startObservable() {

//   console.log('Started');

//   this.subscription = timer(5000).subscribe({

//     next: value => console.log('Timer fired:', value),

//     complete: () => console.log('Completed')

//   });

// }

//   stopObservable() {
//     this.subscription?.unsubscribe();
//   }

// }

// import { Component, OnDestroy } from '@angular/core';
// import { timer, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo implements OnDestroy {

//   subscription?: Subscription;

//   startObservable() {

//     this.stopObservable();

//     console.log('Started');

//     this.subscription = timer(3000, 1000).subscribe({

//       next: value => console.log('Timer fired:', value), // incremented by 1 every second after the initial delay of 3 seconds

//       error: err => console.log('Error:', err),

//       complete: () => console.log('Completed')

//     });

//   }

//   stopObservable() {

//     this.subscription?.unsubscribe();

//   }

//   ngOnDestroy() {

//     this.stopObservable();

//   }

// }

// import { Component } from '@angular/core';
// import { of, map, filter, from } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//     let observable = from([100, 200, 300, 400]);
    
//     observable.pipe( // attach operators to the observable using pipe

//       // map(price => price + price * 0.18)
//       filter(price => price > 250)

//     ).subscribe(value => {

//       console.log(value);

//     });

//   }

// }

import { Component } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

    let subject = new Subject<number>();

    subject.subscribe(value => {
      console.log('Subscriber 1:', value);
    });

    subject.subscribe(value => {
      console.log('Subscriber 2:', value);
    });

    subject.next(10);
    subject.next(20);
    subject.next(30);

    subject.complete();

  }

}