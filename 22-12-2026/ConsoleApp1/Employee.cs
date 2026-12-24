namespace ConsoleApp1
{

    class Employee(int id, string name, decimal salary)
    {
        public int Id { get; set; } = id;

        public string Name { get; set; } = name;

        public decimal Salary { get; set; } = salary;

        public virtual void Work()
        {
            Console.WriteLine($"{Name} is working hard!!");
            Console.WriteLine();
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"ID: {Id}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Salary: {Salary}");
        }


    }

    record EmployeeS
    {
        public int Id { get; set; }

        public string Name { get; set; } = "";
    }

}