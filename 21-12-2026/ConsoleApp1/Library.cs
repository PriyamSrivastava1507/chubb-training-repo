using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Book(int bookId, string title, string author)
    {
        public int BookId = bookId;
        public string Title = title;
        public string Author = author;
        public bool IsAvailable = true;

        public void BorrowBook()
        {
            if (IsAvailable)
            {
                IsAvailable = false;
                Console.WriteLine($"{Title} borrowed successfully.");
            }
            else
            {
                Console.WriteLine($"{Title} is not available.");
            }
        }

        public void ReturnBook()
        {
            IsAvailable = true;
            Console.WriteLine($"{Title} returned successfully.");
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Book ID: {BookId}");
            Console.WriteLine($"Title: {Title}");
            Console.WriteLine($"Author: {Author}");
            Console.WriteLine($"Available: {IsAvailable}");
        }
    }
}
