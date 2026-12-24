using System;
using System.Collections.Generic;
using System.Text;

namespace LinqDelegatesExtensionsPractice
{
    internal class Temperature
    {
        public delegate void TemperatureWarningHandler(int temperature);
        public delegate void TemperatureChangeHandler(int temperature);
        
        public static event TemperatureWarningHandler? TemperatureWarning;
        public static event TemperatureChangeHandler? TemperatureChange;

        public static void UpdateTemperature(int temperature)
        {
            TemperatureChange?.Invoke(temperature);

            if(temperature > 40)
            {
                TemperatureWarning?.Invoke(temperature);
            }
        }

        public static void SendAlert(int temperature)
        {
            Console.WriteLine($"WARNING: Temperature {temperature} above 40");
        }

        public static void LogTemperature(int temperature)
        {
            Console.WriteLine($"Temperature changed to {temperature}");
        }


        //public static void Main()
        //{
        //    TemperatureWarning += SendAlert;
        //    TemperatureChange += LogTemperature;

        //    UpdateTemperature(30);
        //    UpdateTemperature(38);
        //    UpdateTemperature(42);
        //    UpdateTemperature(45);

        //    TemperatureWarning -= SendAlert;

        //    UpdateTemperature(50);
        //}

        
    }
}
