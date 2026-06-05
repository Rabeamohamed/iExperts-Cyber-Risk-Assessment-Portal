
using iExperts.Domain.Entities;

namespace iExperts.Application.Interfaces
{
    public interface IAssessmentRequestRepository
    {
        Task<IEnumerable<AssessmentRequest>> GetAllAsync();
        Task<AssessmentRequest?> GetByIdAsync(int id);
        Task<AssessmentRequest> CreateAsync(AssessmentRequest request);
        Task UpdateAsync(AssessmentRequest request);
        Task<bool> DeleteAsync(int id);
    }
}
