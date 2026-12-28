
using ValidationApplication.Models;
using Microsoft.AspNetCore.Mvc;
using ValidationApplication.Models;

namespace EntityFrameworkApplication.Controllers
{
    public class EmployeeController : Controller
    {
        // GET: Display registration form
        [HttpGet]
        public IActionResult Register()
        {
            return View();
        }

        // POST: Receive submitted employee details
        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Register(Employee employee)
        {
            if (ModelState.IsValid)
            {
                return View("Details", employee);
            }

            return View(employee);
        }
    }
}
