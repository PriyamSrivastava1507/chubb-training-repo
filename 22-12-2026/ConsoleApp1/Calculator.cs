using System;
using System.Collections.Generic;
using System.Data;
using System.Text;

namespace ConsoleApp1
{
    internal class Calculator
    {
        public static int Add(int x, int y)
        {
            return x + y;
        }

        public static decimal Add(decimal x, decimal y) 
        { 
            return x + y; 
        }

        public static int Add(int a, int b, int c)
        {
            return a + b + c;
        }

        public static int Sub(int a, int b)
        {
            return a - b;
        }

        public static int Sub(int a, int b, int c)
        {
            return a - b - c;
        }

        public static decimal Sub(decimal x, decimal y)
        {
            return x - y;
        }

        public static int Mult(int a, int b)
        {
            return a * b;
        }

        public static int Mult(int a, int b, int c)
        {
            return a * b * c;
        }

        public static decimal Mult(decimal a, decimal b)
        {
            return a * b;
        }

        public static double Div(int a, int b)
        {
            if (b != 0)
            {
                return a / b;
            }

            return int.MaxValue;
        }

        public static double Div(double a, double b)
        {
            if (b != 0)
            {
                return a / b;
            }

            return int.MaxValue;
        }


    }
}
