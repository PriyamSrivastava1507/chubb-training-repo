
using Microsoft.AspNetCore.Mvc;

public class ReservationController : Controller
{
    public IActionResult Book()
    {
        // TempData: Survives redirect
        TempData["BookingMessage"] = "Your hotel reservation is confirmed!";

        // ViewData: Does NOT survive redirect
        ViewData["HotelName"] = "Taj Palace";

        // ViewBag: Does NOT survive redirect
        ViewBag.RoomType = "Deluxe Room";

        return RedirectToAction("Confirmation");
    }


    public IActionResult Confirmation()
    {
        // Read the message
        string? message = TempData["BookingMessage"]?.ToString();

        // Retain the message for the next request
        TempData.Keep("BookingMessage");

        // Peek retrieves the message without marking it for deletion
        ViewBag.BookingMessage =
            TempData.Peek("BookingMessage")?.ToString();

        return View();
    }

}
