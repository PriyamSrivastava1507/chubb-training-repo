using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{

    using System;

    // Interface: Defines a common contract for all report types.
    // Any class implementing IReport must provide a Generate() method.
    interface IReport
    {
        void Generate();
    }

    // Concrete implementation of IReport
    class PdfReport : IReport
    {
        public void Generate()
        {
            Console.WriteLine("Generating PDF report");
        }
    }

    // Another implementation of IReport
    class ExcelReport : IReport
    {
        public void Generate()
        {
            Console.WriteLine("Generating Excel report");
        }
    }

    // Another implementation of IReport
    class CsvReport : IReport
    {
        public void Generate()
        {
            Console.WriteLine("Generating CSV report");
        }
    }

    // Service class: Depends on the IReport abstraction,
    // rather than depending on specific report classes.
    //
    // This follows the Open-Closed Principle (OCP):
    // Open for extension, closed for modification.
    class ReportService
    {
        // Accepts any object that implements IReport.
        // Runtime polymorphism determines which Generate()
        // implementation gets executed.
        public void GenerateReport(IReport report)
        {
            report.Generate();
        }
    }

    class ProgramMock
    {
        static void MainFunction(string[] args)
        {
            ReportService service = new();

            // Parent interface reference pointing to different
            // concrete objects. This demonstrates runtime polymorphism.
            IReport report1 = new PdfReport();
            IReport report2 = new ExcelReport();
            IReport report3 = new CsvReport();

            // Same method, different implementations.
            service.GenerateReport(report1);
            service.GenerateReport(report2);
            service.GenerateReport(report3);

            // Adding a new report type doesn't require modifying
            // the existing ReportService class.
        }
    }

}
