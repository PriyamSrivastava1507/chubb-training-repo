using Microsoft.EntityFrameworkCore;

public class IntegrationPracticeAPIApplicationContext(DbContextOptions<IntegrationPracticeAPIApplicationContext> options) : DbContext(options)
{
    public DbSet<IntegrationPracticeAPIApplication.Models.Employees> Employees { get; set; } = default!;
}
