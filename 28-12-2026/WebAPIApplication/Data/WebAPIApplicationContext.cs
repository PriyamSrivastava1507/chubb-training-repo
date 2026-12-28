using Microsoft.EntityFrameworkCore;

public class WebAPIApplicationContext(DbContextOptions<WebAPIApplicationContext> options) : DbContext(options)
{
    public DbSet<WebAPIApplication.Models.Employee> Employee { get; set; } = default!;
}
