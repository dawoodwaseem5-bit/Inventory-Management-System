using backend.DTOs;

namespace backend.Services
{
    public interface IDiscountAdvisoryService
    {
        DiscountAdviceDto EvaluateDiscount(decimal proposedDiscountPercent);
    }
}