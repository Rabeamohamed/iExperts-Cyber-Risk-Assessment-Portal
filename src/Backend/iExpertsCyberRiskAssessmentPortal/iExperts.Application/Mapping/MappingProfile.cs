
using AutoMapper;
using iExperts.Application.DTOs;
using iExperts.Domain.Entities;


namespace iExperts.Application.Mapping
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<AssessmentRequest, AssessmentRequestDto>()
                .ForMember(dest => dest.Status,
                           opt => opt.MapFrom(src => src.Status.ToString()))
                .ForMember(dest => dest.CompanySize,
                           opt => opt.MapFrom(src => src.CompanySize.ToString()))
                .ForMember(dest => dest.RequiredService,
                           opt => opt.MapFrom(src => src.RequiredService.ToString()));

            CreateMap<CreateAssessmentRequestDto, AssessmentRequest>();
        }
    }
}
