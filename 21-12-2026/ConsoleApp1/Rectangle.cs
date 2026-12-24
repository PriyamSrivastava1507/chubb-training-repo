using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Rectangle(int length, int width)
    {
        public int Length = length;
        public int Width = width;

        public int CalculateArea()
        {
            return Length * Width;
        }

        public int CalculatePerimeter()
        {
            return 2 * (Length + Width);
        }
    }
}
