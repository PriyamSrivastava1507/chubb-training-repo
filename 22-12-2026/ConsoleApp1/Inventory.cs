using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Inventory(int id, string name, int avlQty)
    {
        public int ItemID { get; set; } = id;
        public string Name { get; set; } = name;

        private int AvaialableQuantity { get; set; } = avlQty;

        public void AddStock(int quantity)
        {
            if (quantity <= 0)
            {
                Console.WriteLine("The quantity to be added must be greater than zero");
                return;
            }

            AvaialableQuantity += quantity;
        }

        public void RemoveStock(int quantity)
        {
            if (quantity <= 0)
            {
                Console.WriteLine("The quantity to be removed must be greater than zero");
                return;
            }

            AvaialableQuantity -= quantity;

        }
    }
}
