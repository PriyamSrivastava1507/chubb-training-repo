using System.Collections.Generic;
using System.Linq;

using ConsoleApp1;


List<int> num = [1, 2, 3, 4, 5];
var numDouble = num.Select(x => x * 2).ToList();

foreach (var n in numDouble)
{
   Console.WriteLine($"{n} ");
}

Employee e1 = new(1, "Ram", "IT", 25000);

e1.DisplayDetails();

Calculator calc1 = new(15, 5);
calc1.DisplayAllResults();

Calculator calc2 = new(15, 0);
calc2.DisplayAllResults();

Student s1 = new(1, "Priyam", 99, 97, 92);
s1.DisplayDetails();




