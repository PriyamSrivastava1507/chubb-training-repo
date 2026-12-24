using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Developer(int id, string name, decimal salary, string programmingLanguage = ""): Employee(id, name, salary)
    {
        public string ProgrammingLanguage { get; set; } = programmingLanguage;

        public void WriteCode()
        {
            Console.WriteLine($"{Name} is writing code in {ProgrammingLanguage}");
        }

        public override void Work()
        {
            WriteCode();
            Console.WriteLine($"{Name} is working hard as developer");
        }
    }
}
