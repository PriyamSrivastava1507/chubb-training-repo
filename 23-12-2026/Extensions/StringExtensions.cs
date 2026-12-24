using System;
using System.Collections.Generic;
using System.Text;

namespace Extensions
{
    public static class StringExtensions
    {
        public static int WordCount(this string s)
        {
            return s.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
        }
    }
}
