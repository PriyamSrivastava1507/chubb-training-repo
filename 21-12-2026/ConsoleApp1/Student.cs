using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Student(int id, string name, int m1, int m2, int m3)
    {
        public int ID { get; set; } = id;
        public string Name { get; set; } = name;
        public int[] Marks { get; set; } = [ m1, m2, m3 ];

        public int GetTotalMarks()
        {
            return Marks.Sum(x => x);
        }

        public double GetAvgMarks()
        {
            return Marks.Average(x => x);
        } 

        public void DisplayDetails()
        {
            Console.WriteLine($"Student Id: {ID}");
            Console.WriteLine($"Student Name: {Name}");
            Console.WriteLine($"Marks 1: {Marks[0]}");
            Console.WriteLine($"Marks 2: {Marks[1]}");
            Console.WriteLine($"Marks 3: {Marks[2]}");
            Console.WriteLine($"Total Marks: {GetTotalMarks()}");
            Console.WriteLine($"Average Marks: {GetAvgMarks()}");
        }
        
    }
}
