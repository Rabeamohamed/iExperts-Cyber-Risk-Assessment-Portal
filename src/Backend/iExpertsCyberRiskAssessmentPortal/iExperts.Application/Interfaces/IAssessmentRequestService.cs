using iExperts.Application.DTOs;

namespace iExperts.Application.Interfaces
{
    public interface IAssessmentRequestService
    {
        Task<IEnumerable<AssessmentRequestDto>> GetAllAsync();
        Task<AssessmentRequestDto?> GetByIdAsync(int id);
        Task<AssessmentRequestDto> CreateAsync(CreateAssessmentRequestDto dto);
        Task<bool> UpdateStatusAsync(int id, UpdateAssessmentRequestStatusDto dto);
        Task<bool> DeleteAsync(int id);
    }
}