using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    //internal class Employee // Breaking SRP Principle
    //{
    //    public void CalculateSalary()
    //    {
    //        Console.WriteLine("Calculating salary");
    //    }

    //    public void SaveToDatabase()
    //    {
    //        Console.WriteLine("Saving employee to database");
    //    }

    //    public void SendEmail()
    //    {
    //        Console.WriteLine("Sending email");
    //    }
    //}

    class SalaryService
    {
        public void CalculateSalary()
        {
            Console.WriteLine("Calculating Salary...");
        }

        //all salary related task can be defined here

    }

    class EmployeeRepository
    {
        public void Save()
        {
            Console.WriteLine("Saving employee info");
        }

        //Update, delete data
        //Execute a stored procedure
        //Execute a function

        // all repository(databse) related function can be handled here
    }

    class EmailService()
    {
        public Action SendEmail = () =>
        {
            Console.WriteLine("Sending the email");
        };

        // all email related task can be defined here
    }



}
