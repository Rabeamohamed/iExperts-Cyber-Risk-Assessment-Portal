using iExperts.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace iExperts.Infrastructure.Data.Configurations
{
    public class AssessmentRequestConfiguration : IEntityTypeConfiguration<AssessmentRequest>
    {
        public void Configure(EntityTypeBuilder<AssessmentRequest> builder)
        {
            
            builder.HasKey(x => x.Id);

            builder.Property(x => x.FullName)
                .IsRequired()
                .HasMaxLength(100);

            builder.Property(x => x.CompanyName)
                .IsRequired()
                .HasMaxLength(100);

            builder.Property(x => x.Email)
                .IsRequired()
                .HasMaxLength(150);

            builder.Property(x => x.PhoneNumber)
                .IsRequired()
                .HasMaxLength(20);

            builder.Property(x => x.Industry)
                .IsRequired()
                .HasMaxLength(100);

            builder.Property(x => x.Message)
                .HasMaxLength(1000);

            builder.Property(x => x.AdminNotes)
                .HasMaxLength(500);

            builder.Property(x => x.CompanySize)
                .IsRequired();

            builder.Property(x => x.RequiredService)
                .IsRequired();

            builder.Property(x => x.Status)
                .IsRequired();

            builder.Property(x => x.CreatedAt)
                .IsRequired();
        }
    }
    
}
