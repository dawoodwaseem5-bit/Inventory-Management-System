public class DiscountAdviceDto
{
    public bool IsOutsideNormalRange { get; set; }
    public double ConfidenceScore { get; set; } // e.g., 0 to 100
    public string Explanation { get; set; } = string.Empty;
}