
using iExperts.Domain.Enums;

namespace iExperts.Application.DTOs
{
    public class CreateAssessmentRequestDto
    {
        public string FullName { get; set; } = string.Empty;
        public string CompanyName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string PhoneNumber { get; set; } = string.Empty;
        public string Industry { get; set; } = string.Empty;
        public CompanySize CompanySize { get; set; } 
        public ServiceType RequiredService { get; set; } 
        public string Message { get; set; } = string.Empty;
    }
}
