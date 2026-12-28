using Microsoft.AspNetCore.Mvc;

namespace MovieWebApplication.Controllers
{
    public class MovieController : Controller
    {
        public IActionResult Index()
        {
            ViewData["Name"] = "Interstellar";
            ViewData["Director"] = "Christopher Nolan";
            ViewData["Genre"] = "Science Fiction";
            ViewData["Duration"] = 169;
            ViewData["ReleaseYear"] = 2014;

            return View();
        }

        public IActionResult Recommendations()
        {
            List<string> movies = ["Doomsday", "Hail Mary", "The Odyssey", "Brand New Day"];
            ViewBag.Movies = movies;
            return View();
        }
    }
}
