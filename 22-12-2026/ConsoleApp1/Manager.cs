using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Manager(int id, string name, decimal salary, int teamSize = 5) : Employee(id, name, salary)
    {
        public int TeamSize { get; set; } = teamSize;

        public void ManageTeam()
        {
            Console.WriteLine($"{Name} is managing a team of {TeamSize} people");
        }

        public override void Work()
        {
            ManageTeam();
            Console.WriteLine($"{Name} is working hard as manager");
        }
    }
}
