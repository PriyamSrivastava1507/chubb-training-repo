using System;
using System.Collections.Generic;
using System.Text;

namespace Extensions
{
    public static class NumberExtensions
    {
        public static bool IsEven(this int number)
        {
            return number % 2 == 0;
        }

        public static int Square(this int number)
        {
            return number * number;
        }

        public static bool IsPositive(this int number)
        {
            return number > 0;
        }
    }
}
