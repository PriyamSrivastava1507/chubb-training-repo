import { Component, signal } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-shopping-cart-subject-demo',
  styleUrl: './shopping-cart-subject-demo.css',
  templateUrl: './shopping-cart-subject-demo.html',
})
export class ShoppingCartSubjectDemo {
  itemCount = signal<number>(0);
  
  cartSubject = new BehaviorSubject<number>(0);

  cart1?: Subscription;
  cart2?: Subscription;

  isCart1Subscribed = signal<boolean>(false);
  isCart2Subscribed = signal<boolean>(false);

  subscribeCart1() {
    this.cart1?.unsubscribe();
    this.isCart1Subscribed.set(true);

    this.cart1 = this.cartSubject.subscribe(count => {
      console.log('Cart 1 count:', count);
    })
  }

  subscribeCart2() {
    this.cart2?.unsubscribe();
    this.isCart2Subscribed.set(true);

    this.cart2 = this.cartSubject.subscribe(count => {
      console.log('Cart 2 count:', count);
    })
  }

  unsubscribeCart1() {
    this.cart1?.unsubscribe();
    this.isCart1Subscribed.set(false);
  }

  unsubscribeCart2() {
    this.cart2?.unsubscribe();
    this.isCart2Subscribed.set(false);
  }

  addItemToCart() {
    this.itemCount.update(count => count + 1);
    this.cartSubject.next(this.itemCount());
  }

  removeItemFromCart() {
    this.itemCount.update(count => Math.max(count - 1, 0));
    this.cartSubject.next(this.itemCount());
  }
}
