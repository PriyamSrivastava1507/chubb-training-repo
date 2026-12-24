using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Text;

namespace ConsoleApp1
{
    internal class Calculator(int num1, int num2)
    {
        private int Num1 { get; set; } = num1;
        private int Num2 {  get; set; } = num2;


        public int Add()
        {
            return Num1 + Num2; 
        }
        
        public int Subtract()
        {
            return Num1 - Num2;
        }

        public int Multiply() { 
            return Num1 * Num2;
        }

        public bool Divide(out int result)
        {
            result = 0;

            if (Num2 != 0)
            {
                result = Num1 / Num2;
                return true;
            }

            return false;
        }

        public void DisplayAllResults()
        {
            Console.WriteLine(Add());
            Console.WriteLine(Subtract());
            Console.WriteLine(Multiply());

            if(Divide(out var result))
            {
                Console.WriteLine(result);
            }
            else
            {
                Console.WriteLine("Division by zero not possible");
            }
        }
    } 
}
