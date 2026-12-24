import { Service } from '@angular/core';

@Service()
export class LibraryService {
    totalBooks = 50;
    availableBooks = 50;

    getAvailableBooks() {
        return this.availableBooks;
    }

    addBooks(count: number) {
        if (count > 0) {
            this.availableBooks += count;
            this.totalBooks += count;
            return true;
        }
        return false;
    }

    borrowBooks(count: number) {
        if (this.availableBooks >= count) {
            this.availableBooks -= count;
            return true;
        } else {
            return false;
        }
    }

    returnBooks(count: number) {
        if (count > 0 && this.availableBooks + count <= this.totalBooks) {
            this.availableBooks += count;
            return true;
        }
        return false;
    }

    isAvailable(count: number) {
        return this.availableBooks >= count;
    }
}
