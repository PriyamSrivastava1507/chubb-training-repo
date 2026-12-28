using Microsoft.EntityFrameworkCore;

public class EntityFrameworkApplicationContext(DbContextOptions<EntityFrameworkApplicationContext> options) : DbContext(options)
{
    public DbSet<EntityFrameworkApplication.Models.Employee> Employee { get; set; } = default!;
}
