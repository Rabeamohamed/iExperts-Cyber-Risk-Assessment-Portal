using iExperts.Domain.Enums;

namespace iExperts.Domain.Entities
{
    public class AssessmentRequest : BaseEntity
    {
        public string FullName { get; set; } = string.Empty;
        public string CompanyName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string PhoneNumber { get; set; } = string.Empty;
        public string Industry { get; set; } = string.Empty;
        public CompanySize CompanySize { get; set; } 
        public ServiceType RequiredService { get; set; } 
        public string Message { get; set; } = string.Empty;
        public AssessmentStatus Status { get; set; } = AssessmentStatus.Pending;
        public string? AdminNotes { get; set; }
    }
}
