using backend.DTOs;

namespace backend.Services
{
    public class DiscountAdvisoryService : IDiscountAdvisoryService
    {
        private readonly List<decimal> _historicalDiscounts = new()
        {
            5.0m, 5.0m, 10.0m, 12.5m, 0.0m, 15.0m, 5.0m, 8.0m, 10.0m, 10.0m,
            2.5m, 0.0m, 12.0m, 15.0m, 5.0m, 8.5m, 10.0m, 7.5m, 5.0m, 10.0m
        };

        public DiscountAdviceDto EvaluateDiscount(decimal proposedDiscountPercent)
        {
            decimal mean = _historicalDiscounts.Average();
            double sumOfSquares = _historicalDiscounts.Select(val => (double)(val - mean) * (double)(val - mean)).Sum();
            double standardDeviation = Math.Sqrt(sumOfSquares / _historicalDiscounts.Count);
            decimal upperThreshold = mean + (decimal)(1.5 * standardDeviation);
            bool isOutsideRange = proposedDiscountPercent > upperThreshold;
            double deviation = (double)(proposedDiscountPercent - mean);
            double confidence = Math.Min(99.9, Math.Max(0, (deviation / standardDeviation) * 25));

            string explanation = isOutsideRange 
                ? $"Warning: The proposed discount of {proposedDiscountPercent}% exceeds the normal maximum threshold of {upperThreshold:F1}%. Historical average is {mean:F1}%."
                : $"The proposed discount of {proposedDiscountPercent}% is within normal historical ranges.";

            return new DiscountAdviceDto
            {
                IsOutsideNormalRange = isOutsideRange,
                ConfidenceScore = Math.Round(confidence, 1),
                Explanation = explanation
            };
        }
    }
}