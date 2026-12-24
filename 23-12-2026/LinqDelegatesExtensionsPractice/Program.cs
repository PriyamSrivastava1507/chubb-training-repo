using LinqDelegatesExtensionsPractice;
using System;
using System.Collections.Generic;
using System.Linq;
namespace LinqDelegatesExtensionsPractice;

//List<Product> products =
//[
//    new(101, "Laptop", "Electronics", 55000, 10),
//    new(102, "Mouse", "Accessories", 800, 20),
//    new(103, "Keyboard", "Accessories", 1500, 15),
//    new(104, "Monitor", "Electronics", 12000, 5),
//    new(105, "Webcam", "Accessories", 3000, 3),
//    new(106, "Tablet", "Electronics", 25000, 8)
//];

//products.Where(p => p.Price > 5000).ToList().ForEach(p =>
//{
//    Console.WriteLine($"ID: {p.ID}");
//    Console.WriteLine($"Name: {p.Name}");
//    Console.WriteLine($"Category: {p.Category}");
//    Console.WriteLine($"Price: {p.Price}");
//    Console.WriteLine($"Quantity: {p.Quantity}");
//    Console.WriteLine();
//});
//Console.WriteLine();

//products.Select(p => p.Name).ToList().ForEach(p =>
//{
//    Console.WriteLine($"Name: {p}");
//    Console.WriteLine();
//});
//Console.WriteLine();

//products.OrderByDescending(p => p.Price).ToList().ForEach(p =>
//{
//    Console.WriteLine($"ID: {p.ID}");
//    Console.WriteLine($"Name: {p.Name}");
//    Console.WriteLine($"Category: {p.Category}");
//    Console.WriteLine($"Price: {p.Price}");
//    Console.WriteLine($"Quantity: {p.Quantity}");
//    Console.WriteLine();
//});
//Console.WriteLine();

//products.OrderByDescending(p => p.Price).Take(3).ToList().ForEach(p =>
//{
//    Console.WriteLine($"ID: {p.ID}");
//    Console.WriteLine($"Name: {p.Name}");
//    Console.WriteLine($"Category: {p.Category}");
//    Console.WriteLine($"Price: {p.Price}");
//    Console.WriteLine($"Quantity: {p.Quantity}");
//    Console.WriteLine();
//});
//Console.WriteLine();

//var groupProducts = products.GroupBy(p => p.Category);

//foreach (var group in groupProducts)
//{
//    Console.WriteLine($"Category: {group.Key}");

//    foreach (var p in group)
//    {
//        Console.WriteLine($"ID: {p.ID}");
//        Console.WriteLine($"Name: {p.Name}");
//        Console.WriteLine($"Price: {p.Price}");
//        Console.WriteLine($"Quantity: {p.Quantity}");
//        Console.WriteLine();
//    }
//}

//groupProducts.Select(p => p.Average(p => p.Price)).ToList().ForEach(avg => Console.WriteLine($"Average: {avg}"));
//Console.WriteLine();

//Console.WriteLine($"Total Inventory Value: {products.Select(p => p.Price * p.Quantity).Sum()}");
//Console.WriteLine();

//products.Where(p => p.Quantity < 5).ToList().ForEach(p =>
//{
//    Console.WriteLine($"ID: {p.ID}");
//    Console.WriteLine($"Name: {p.Name}");
//    Console.WriteLine($"Category: {p.Category}");
//    Console.WriteLine($"Price: {p.Price}");
//    Console.WriteLine($"Quantity: {p.Quantity}");
//    Console.WriteLine();
//});
//Console.WriteLine();




//public class Program
//{
//    public delegate int DeliveryCharge(int distance);

//    public static int Standard(int distance) {
//        return 10 * distance;
//    }

//    public static int Express(int distance)
//    {
//        return 20 * distance;
//    }

//    public static int Premium(int distance)
//    {
//        return 30 * distance;
//    }

//    public static int CalculateDelivery(int distance, DeliveryCharge dc)
//    {
//        return dc(distance);
//    }

//    public static void Main(string[] args)
//    {
//        int distance = 100;
//        Console.WriteLine($"Standard: {CalculateDelivery(distance, Standard)}");
//        Console.WriteLine($"Express: {CalculateDelivery(distance, Express)}");
//        Console.WriteLine($"Premium: {CalculateDelivery(distance, Premium)}");
//    }
//}

List<Students> students =
[
    new(101, "Rahul", 1),
    new(102, "Priya", 2),
    new(103, "Amit", 1),
    new(104, "Sneha", 3),
    new(105, "Kiran", 5)
];

List<Courses> courses =
[
    new(1, "C#"),
    new(2, "Angular"),
    new(3, "SQL"),
    new(4, "Python")
];



