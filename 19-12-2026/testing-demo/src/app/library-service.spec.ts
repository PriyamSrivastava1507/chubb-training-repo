import { TestBed } from '@angular/core/testing';
import { LibraryService } from './library-service';

describe('LibraryService', () => {
  let service: LibraryService;

  //runs before every test (it block), so the component is re-initialized before every test
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LibraryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the correct number of available books', () => {
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('should add books correctly', () => {
    service.addBooks(10);
    expect(service.getAvailableBooks()).toBe(60); 
  });

  it('should borrow books correctly', () => {
    service.borrowBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('should not allow borrowing more books than available', () => {
    expect(service.borrowBooks(60)).toBe(false);
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('should not allow returning more books than total', () => {
    expect(service.returnBooks(5)).toBe(false);
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('should handle burrowing and returning books correctly', () => {
    expect(service.borrowBooks(10)).toBe(true);
    expect(service.getAvailableBooks()).toBe(40);
    expect(service.returnBooks(5)).toBe(true);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('should correctly check availability of books', () => {
    expect(service.isAvailable(20)).toBe(true);
    expect(service.isAvailable(100)).toBe(false);
  });

  it('should not allow adding negative number of books', () => {
    service.addBooks(-5);
    expect(service.addBooks(-5)).toBe(false);
    expect(service.getAvailableBooks()).toBe(50);
  });

});
