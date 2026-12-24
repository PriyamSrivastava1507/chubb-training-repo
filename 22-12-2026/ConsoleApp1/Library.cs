using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Library
    {
        private int availableBooks = 50;

        public int AvailableBooks { get { return availableBooks; } }

        public void AddBooks(int quantity)
        {
            if (quantity > 0)
            {
                availableBooks += quantity;
            }
            else
            {
                Console.WriteLine("Invalid Quantity");
            }
        }

        public void BorrowBooks(int quantity)
        {
            if (quantity > 0 && availableBooks - quantity >= 0)
            {
                availableBooks -= quantity;
            }
            else
            {
                Console.WriteLine("Invalid Quantity");
            }
        }    
    }
}
