using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class HotelRoom(int roomNumber, string roomType, double pricePerNight)
    {
        public int RoomNumber = roomNumber;
        public string RoomType = roomType;
        public double PricePerNight = pricePerNight;
        public bool IsOccupied = false;

        public void CheckIn()
        {
            if (!IsOccupied)
            {
                IsOccupied = true;
                Console.WriteLine($"Room {RoomNumber} checked in successfully.");
            }
            else
            {
                Console.WriteLine("Room is already occupied.");
            }
        }

        public void CheckOut()
        {
            IsOccupied = false;
            Console.WriteLine($"Room {RoomNumber} checked out successfully.");
        }

        public double CalculateBill(int nights)
        {
            return PricePerNight * nights;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Room Number: {RoomNumber}");
            Console.WriteLine($"Room Type: {RoomType}");
            Console.WriteLine($"Price Per Night: {PricePerNight}");
            Console.WriteLine($"Occupied: {IsOccupied}");
        }
    }
}
