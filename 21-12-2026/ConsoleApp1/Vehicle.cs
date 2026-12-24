using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Vehicle(string registrationNumber, string brand, string model, int speed)
    {
        public string RegistrationNumber = registrationNumber;
        public string Brand = brand;
        public string Model = model;
        public int Speed = speed;

        public void Accelerate(int value)
        {
            Speed += value;
        }

        public void Brake(int value)
        {
            Speed = Math.Max(0, Speed - value);
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Registration: {RegistrationNumber}");
            Console.WriteLine($"Brand: {Brand}");
            Console.WriteLine($"Model: {Model}");
            Console.WriteLine($"Speed: {Speed}");
        }
    }
}
