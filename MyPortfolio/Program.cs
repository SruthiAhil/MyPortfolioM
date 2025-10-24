using Microsoft.EntityFrameworkCore;
using userProfileService.Data;
using userProfileService.Models;
using userProfileService.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader());
});
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddDbContext<UserDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("UserDb"),
    sqlServerOptions => sqlServerOptions.EnableRetryOnFailure()));
builder.Services.AddDbContext<PortfolioDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("portfolioDB"), 
    sqlServerOptions => sqlServerOptions.EnableRetryOnFailure())); ;
builder.Services.AddScoped<IPortfolioService, PortfolioService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowAll");

app.UseAuthorization();

app.MapControllers();
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;

    try
    {
        var userDbContext = services.GetRequiredService<UserDbContext>();
        var portfolioDbContext = services.GetRequiredService<PortfolioDbContext>();

        userDbContext.Database.EnsureCreated();
        portfolioDbContext.Database.EnsureCreated();
        userDbContext.Database.Migrate();
        portfolioDbContext.Database.Migrate();
    }
    catch (Exception ex)
    {
        Console.WriteLine($"❌ Error creating databases: {ex.Message}");
    }
}


app.Run();
