

using AutoMapper;
using iExperts.Application.DTOs;
using iExperts.Application.Interfaces;
using iExperts.Domain.Entities;

namespace iExperts.Application.Services
{
    public class AssessmentRequestService : IAssessmentRequestService
    {
        private readonly IAssessmentRequestRepository _repository;
        private readonly IMapper _mapper;

        public AssessmentRequestService(
            IAssessmentRequestRepository repository,
            IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<AssessmentRequestDto>> GetAllAsync()
        {
            var requests = await _repository.GetAllAsync();
            return _mapper.Map<IEnumerable<AssessmentRequestDto>>(requests);
        }

        public async Task<AssessmentRequestDto?> GetByIdAsync(int id)
        {
            var request = await _repository.GetByIdAsync(id);
            if (request == null) return null;
            return _mapper.Map<AssessmentRequestDto>(request);
        }

        public async Task<AssessmentRequestDto> CreateAsync(CreateAssessmentRequestDto dto)
        {
            var entity = _mapper.Map<AssessmentRequest>(dto);
            var created = await _repository.CreateAsync(entity);
            return _mapper.Map<AssessmentRequestDto>(created);
        }

        public async Task<bool> UpdateStatusAsync(int id, UpdateAssessmentRequestStatusDto dto)
        {
            var request = await _repository.GetByIdAsync(id);
            if (request == null) return false;

            request.Status = dto.Status;
            await _repository.UpdateAsync(request);
            return true;
        }
        public async Task<bool> DeleteAsync(int id)
        {
            return await _repository.DeleteAsync(id);
        }
    }
}

