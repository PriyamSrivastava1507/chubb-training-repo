using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        ////default action, shown on web as localhost:5090/student - index or default page
        //public string Index()
        //{
        //    return "This is a student's page";
        //}

        ////action, shown on web as localhost:5090/student/firstname
        //public string FirstName()
        //{
        //    return "Priyam";
        //}

        ////action, shown on web as localhost:5090/student/firstname
        //public string LastName()
        //{
        //    return "Srivastava";
        //}

        public IActionResult Index()
        {
            //ViewData["Name"] = "Rahul";
            //ViewData["Age"] = 22;
            //ViewData["Course"] = "Computer Science";
            //ViewData["Marks"] = 85;


            //List<string> students = ["A", "B", "C",  "D", "E", "F"];
            //ViewData["Students"] = students;

            //ViewBag.Name = "Rahul";
            //ViewBag.Age = 22;
            //ViewBag.Course = "Computer Science";
            //ViewBag.Marks = 85;

            List<string> students = ["A", "B", "C", "D", "E", "F"];
            ViewBag.Students = students;

            return View();
        }

        public IActionResult FirstName()
        {
            return View();
        }

        public IActionResult LastName()
        {
            return View();
        }
    }
}
