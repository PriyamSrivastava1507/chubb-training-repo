using System;
using System.Collections.Generic;
using System.Xml.Linq;

class Program
{
    public static void Main(string[] args)
    {
        //Task 1
        List<string> names = ["Rahul", "Rohit", "Sakshi", "Subham", "Gaitonde"];

        names.ForEach(name => Console.WriteLine(name));
        Console.WriteLine();


        names.AddRange(["Sneha", "Priya"]);
        names.Insert(2, "Anshul");
        names.Remove("Rohit");

        if (names.IndexOf("Priya") is var index && index != -1)
        {
            names[index] = "Anjali";
        }

        var doesExists = names.Contains("Sneha");
        Console.WriteLine($"Sneha Exists? {doesExists}");
        Console.WriteLine();

        names.Sort();
        names.ForEach(name => Console.WriteLine(name));
        Console.WriteLine($"No. of elements: {names.Count}");
        Console.WriteLine();

        //Task 2
        Dictionary<string, int> products = new()
        {
            ["Laptop"] = 50000,
            ["Mouse"] = 800,
            ["Keyboard"] = 1200,
            ["Monitor"] = 10000
        };

        foreach (var (name, price) in products)
        {
            Console.WriteLine($"{name}: {price}");
        }
        Console.WriteLine();

        products.Add("Webcam", 3000);
        products["Laptop"] = 52000;

        products.Remove("Mouse");
        var monitorPrice = products["Monitor"];
        Console.WriteLine($"Price of monitor: {monitorPrice}");

        doesExists = products.ContainsKey("Monitor");
        Console.WriteLine($"Monitor Exists? {doesExists}");
        Console.WriteLine();

        if(products.TryAdd("Keyboard", 1750))
        {
            Console.WriteLine("Success");
            Console.WriteLine();
        }
        else
        {
            Console.WriteLine("Keyboard Already exists");
            Console.WriteLine();
        }

        products.TryGetValue("Printer", out int priceP);
        Console.WriteLine($"Price of Printer = {priceP}");
        Console.WriteLine();

        foreach(var(name, price) in products)
        {
            Console.WriteLine($"{name}: {price}");
        }
        Console.WriteLine();

        Console.WriteLine($"Count: {products.Count}");

        //Task 3
        Dictionary<string, List<string>> departments = new()
        {
            { "IT", ["Rahul", "Priya", "Arjun"] },
            { "HR", ["Sneha", "Kiran" ] },
            { "Finance", ["Amit", "Neha"] }
        };

        departments["IT"].Add("Rohit");

        departments["HR"].Remove("Kiran");

        departments.Add("Marketing",
            ["Ananya", "Vikram"]);

        Console.WriteLine("IT Employees:");

        foreach (string employee in departments["IT"])
        {
            Console.WriteLine(employee);
        }

        Console.WriteLine("\nEmployee Count by Department:");

        foreach (var department in departments)
        {
            Console.WriteLine($"{department.Key}: {department.Value.Count} employees");
        }

        Console.WriteLine("\nAll Departments and Employees:");

        foreach (var department in departments)
        {
            Console.WriteLine($"\nDepartment: {department.Key}");

            foreach (string employee in department.Value)
            {
                Console.WriteLine($"- {employee}");
            }
        }

    }
}