//using ConsoleApp1;

//Employee dev1 = new Developer(1, "Rahul", 45000.50m, "C#");
//Employee mnr1 = new Manager(3, "Ron", 1_00_000.05m, 10);

//dev1.Work();
//Console.WriteLine();

//mnr1.Work();
//Console.WriteLine();

//Console.WriteLine("Add:");
//Console.WriteLine(Calculator.Add(1, 2));
//Console.WriteLine(Calculator.Add(1, 2, 3));
//Console.WriteLine(Calculator.Add(1.09m, 2.02m));
//Console.WriteLine();


//Console.WriteLine("Subtract:");
//Console.WriteLine(Calculator.Sub(6, 2));
//Console.WriteLine(Calculator.Sub(15, 5, 3));
//Console.WriteLine(Calculator.Add(5.01m, 2.02m));
//Console.WriteLine();

//Console.WriteLine("Multiply:");
//Console.WriteLine(Calculator.Mult(5, 3));
//Console.WriteLine(Calculator.Mult(5, 3, 6));
//Console.WriteLine(Calculator.Mult(1.09m, 2.02m));
//Console.WriteLine();

//Console.WriteLine("Divide:");
//Console.WriteLine(Calculator.Div(4, 2));
//Console.WriteLine(Calculator.Div(2.8, 1.4));
//Console.WriteLine();

//Report report1 = new PdfReport() { Title = "Employee Report" };

//report1.DisplayTitle();
//report1.Generate();
//Console.WriteLine();

//Report report2 = new ExcelReport() { Title = "Attendance Report" };

//report2.DisplayTitle();
//report2.Generate();
//Console.WriteLine();

//Report report3 = new CsvReport() { Title = "Inventory Report" };

//report3.DisplayTitle();
//report3.Generate();
//Console.WriteLine();

using ConsoleApp1;

EmployeeS e1 = new()
{
    Id = 1,
    Name = "Foo",
};

EmployeeS e2 = new()
{
    Id = 1,
    Name = "Foo",
};

Console.WriteLine(e1 == e2);

Car c1 = new();
c1.StartCar();
c1.StopCar();




