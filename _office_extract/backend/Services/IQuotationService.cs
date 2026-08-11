using backend.DTOs;

namespace backend.Services
{
    public interface IQuotationService
    {
        Task<object> GetQuotationsPaginatedAsync(int page, int pageSize, string search, string email = "", string role = "", string sort = "");
        Task<(bool Success, string Message, QuotationResponseDto? Quotation, DiscountAdviceDto? Advice)> CreateQuotationAsync(QuotationCreateDto dto, string email, string role, bool overrideAi = false);
        Task<(bool Success, string Message, QuotationResponseDto? UpdatedQuotation, DiscountAdviceDto? Advice)> FinalizeQuotationAsync(int id, QuotationFinalizeDto dto, string email, bool overrideAi = false);
        Task<(bool Success, string Message, QuotationResponseDto? UpdatedQuotation)> UpdateQuotationStatusAsync(int id, string status, string username);
        Task<(bool Success, string Message)> DeleteQuotationAsync(int id, string username);
    }
}
