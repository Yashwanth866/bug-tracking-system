using Microsoft.EntityFrameworkCore;
using BugAPI; 
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<Bug> Bugs { get; set; }
}