using iExperts.Application.Interfaces;
using iExperts.Application.Mapping;
using iExperts.Application.Services;
using iExperts.Infrastructure.Data;
using iExperts.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;

namespace iExperts.API.Extensions
{
    public static class ServiceExtensions
    {
        public static IServiceCollection AddApplicationServices(this IServiceCollection services,IConfiguration configuration)
        {
            // Database
            services.AddDbContext<AppDbContext>(options => options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

            // AutoMapper
            services.AddAutoMapper(typeof(MappingProfile));

            // Repositories
            services.AddScoped<IAssessmentRequestRepository, AssessmentRequestRepository>();

            // Services
            services.AddScoped<IAssessmentRequestService, AssessmentRequestService>();

            return services;
        }
    }

}
