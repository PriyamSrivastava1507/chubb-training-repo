using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Engine
    {
        public void Start()
        {
            Console.WriteLine("Engine started");
        }

        public void Stop()
        {
            Console.WriteLine("Engine stopped");
        }
    }
    internal class Car
    {
        private Engine engine = new();

        public void StartCar()
        {
            engine.Start();
            Console.WriteLine("Car started");
        }

        public void StopCar()
        {
            engine.Stop();
            Console.WriteLine("Car stopped");
        }

    }
}
