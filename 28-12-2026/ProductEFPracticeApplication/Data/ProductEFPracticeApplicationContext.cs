using Microsoft.EntityFrameworkCore;

public class ProductEFPracticeApplicationContext(DbContextOptions<ProductEFPracticeApplicationContext> options) : DbContext(options)
{
    public DbSet<ProductEFPracticeApplication.Models.Product> Product { get; set; } = default!;

    public DbSet<ProductEFPracticeApplication.Models.Order> Order { get; set; } = default!;
}
