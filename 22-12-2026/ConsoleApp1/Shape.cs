using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal abstract class Shape
    {
        public abstract int CalculateArea();
        public abstract int CalculatePerimeter();
    }


    internal class Rectangle(int l, int b): Shape
    {
        public int Length { get; set; } = l;
        public int Breadth { get; set; } = b;

        public override int CalculateArea()
        {
            return Length * Breadth;
        }

        public override int CalculatePerimeter()
        {
            return 2 * (Length + Breadth);
        }
    }

    internal class Square(int side) : Shape
    {
        public int Side { get; set; } = side;

        public override int CalculateArea()
        {
            return Side * Side;
        }

        public override int CalculatePerimeter()
        {
            return 4 * Side;
        }
    }
}
