namespace ProductEFPracticeApplication.Models
{
    public class Order
    {
        public int ID { get; set; }

        public string FirstName { get; set; }

        public string LastName { get; set; }

        public string Address { get; set; }

        public int PhoneNumber { get; set; }

        public int Quantity { get; set; }

        public int? ProductId { get; set; } // Foreign Key

        public Product? Product { get; set; } // Navigation Property
    }
}
