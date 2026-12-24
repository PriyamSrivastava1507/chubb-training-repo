using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Employee(int id, string name, string department, int salary)
    {
        public int ID { get; set; } = id;
        public string Name { get; set; } = name;
        public string Department { get; set; } = department;
        public int Salary { get; set; } = salary;

        public void DisplayDetails()
        {
            Console.WriteLine($"ID: {ID}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Department: {Department}");
            Console.WriteLine($"Salary: {Salary}");
        }
    }
}
