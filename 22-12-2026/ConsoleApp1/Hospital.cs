using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Hospital
    {
        public int PatientID { get; init; }
        public string Name { get; set; } = "";

        private int _age;
        public int Age
        {
            get
            {
                return _age;
            }
            set
            {
                if (value >= 0 && value <= 120)
                {
                    _age = value;
                }
                else
                {
                    Console.WriteLine("Age must be between 0 and 120");
                }
            }
        }

        public int NumberOfDays { get; set; }
        public int ChargePerDay { get; set; }

        public Hospital()
        {
            PatientID = 1;
            Name = "Rahul";
            Age = 30;
            NumberOfDays = 30;
            ChargePerDay = 100;
        }

        public Hospital(int id, string name, int age, int numberOfDays, int chargePerDay)
        {
            PatientID = id;
            Name = name;
            Age = age;
            NumberOfDays = numberOfDays;
            ChargePerDay = chargePerDay;
        }

        public int CalculateBill()
        {
            return NumberOfDays * ChargePerDay;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"ID: {PatientID}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Age: {Age}");
            Console.WriteLine($"Number of days admitted:  {NumberOfDays}");
            Console.WriteLine($"Charge per day: {ChargePerDay}");
            Console.WriteLine($"Total Bill: {CalculateBill()}");
        }
    }

}
