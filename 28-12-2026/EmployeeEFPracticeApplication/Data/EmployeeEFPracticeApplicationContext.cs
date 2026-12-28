using Microsoft.EntityFrameworkCore;

public class EmployeeEFPracticeApplicationContext(DbContextOptions<EmployeeEFPracticeApplicationContext> options) : DbContext(options)
{
    public DbSet<EmployeeEFPracticeApplication.Models.Employee> Employee { get; set; } = default!;
}
