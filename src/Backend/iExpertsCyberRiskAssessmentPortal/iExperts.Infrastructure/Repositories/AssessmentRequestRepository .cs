

using iExperts.Application.Interfaces;
using iExperts.Domain.Entities;
using iExperts.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace iExperts.Infrastructure.Repositories
{
    public class AssessmentRequestRepository : IAssessmentRequestRepository
    {
        private readonly AppDbContext _context;

        public AssessmentRequestRepository(AppDbContext context)
        {
            _context = context;
        }
        public async Task<AssessmentRequest> CreateAsync(AssessmentRequest request)
        {
            _context.AssessmentRequests.Add(request);
            await _context.SaveChangesAsync();
            return request;
        }
        public async Task<IEnumerable<AssessmentRequest>> GetAllAsync()
        {
            return await _context.AssessmentRequests.OrderByDescending(x => x.CreatedAt).ToListAsync();
        }

        public async Task<AssessmentRequest?> GetByIdAsync(int id)
        {
            return await _context.AssessmentRequests.FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task UpdateAsync(AssessmentRequest request)
        {
            request.UpdatedAt = DateTime.Now;
            _context.AssessmentRequests.Update(request);
            await _context.SaveChangesAsync();
        }
        public async Task<bool> DeleteAsync(int id)
        {
            var request = await _context.AssessmentRequests.FirstOrDefaultAsync(x => x.Id == id);

            if (request == null) return false;

            _context.AssessmentRequests.Remove(request);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
