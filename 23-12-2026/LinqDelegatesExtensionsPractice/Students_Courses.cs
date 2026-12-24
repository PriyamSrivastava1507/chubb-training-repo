using System;
using System.Collections.Generic;
using System.Text;

namespace LinqDelegatesExtensionsPractice
{
    record Students(int StudentId, string Name, int CourseId);
    record Courses(int CourseId, string CourseName);
}
