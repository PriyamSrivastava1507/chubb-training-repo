using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Vehicle(int vehicleNumber, string brand, string model)
    {
        public int VehicleNumber { get; set; } = vehicleNumber;
        public string Brand { get; set; } = brand;
        public string Model { get; set; } = model;

        public virtual void Start()
        {
            Console.WriteLine($"Vehicle {Brand} {Model} started");
            Console.WriteLine();
        }
    }

    //internal class Car(int vehicleNumber, string brand, string model, int numberOfDoors): Vehicle(vehicleNumber, brand, model)
    //{
    //    public int NumberOfDoors { get; set; } = numberOfDoors;

    //    public override void Start()
    //    {
    //        Console.WriteLine($"Car {Brand} {Model} started");
    //        Console.WriteLine($"No. of Doors: { NumberOfDoors }");
    //        Console.WriteLine();
    //    }
    //}

    internal class Bike(int vehicleNumber, string brand, string model, int engineCapacity) : Vehicle(vehicleNumber, brand, model)
    {
        public int EngineCapacity { get; set; } = engineCapacity;

        public override void Start()
        {
            Console.WriteLine($"Bike {Brand} {Model} started");
            Console.WriteLine($"Engine Capacity: {EngineCapacity}");
            Console.WriteLine();
        }
    }

    internal class Bus(int vehicleNumber, string brand, string model, int numberOfDoors) : Vehicle(vehicleNumber, brand, model)
    {
        public int SeatingCapacity { get; set; } = numberOfDoors;

        public override void Start()
        {
            Console.WriteLine($"Bus {Brand} {Model} started");
            Console.WriteLine($"Seating Capacity: {SeatingCapacity}");
            Console.WriteLine();
        }
    }
}
