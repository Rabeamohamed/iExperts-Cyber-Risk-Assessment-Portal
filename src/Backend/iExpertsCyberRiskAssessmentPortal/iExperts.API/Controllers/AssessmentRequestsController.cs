using iExperts.Application.DTOs;
using iExperts.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace iExperts.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AssessmentRequestsController : ControllerBase
    {
        private readonly IAssessmentRequestService _assessmentRequestService;

        public AssessmentRequestsController(IAssessmentRequestService assessmentRequestService)
        {
            _assessmentRequestService = assessmentRequestService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var assessmentRequests = await _assessmentRequestService.GetAllAsync();
            return Ok(assessmentRequests);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var assessmentReq = await _assessmentRequestService.GetByIdAsync(id);
            if (assessmentReq == null)
                return NotFound(new { message = $"Request with id {id} not found" });

            return Ok(assessmentReq);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateAssessmentRequestDto assessmentDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var assessmentRequest = await _assessmentRequestService.CreateAsync(assessmentDto);
            return CreatedAtAction(nameof(GetById), new { id = assessmentRequest.Id }, assessmentRequest);
        }

        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateAssessmentRequestStatusDto requestDto)
        {
            var updatedRequest = await _assessmentRequestService.UpdateStatusAsync(id, requestDto);
            if (!updatedRequest)
                return NotFound(new { message = $"Request with id {id} not found" });

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deletedRequest = await _assessmentRequestService.DeleteAsync(id);
            if (!deletedRequest)
                return NotFound(new { message = $"Request with id {id} not found" });

            return NoContent();
        }
    }
}
