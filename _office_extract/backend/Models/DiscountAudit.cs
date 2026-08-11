public class DiscountAudit
{
    public int Id { get; set; }
    public int QuotationId { get; set; }
    public decimal ProposedDiscount { get; set; }
    public bool AiFlagged { get; set; }
    public double AiConfidence { get; set; }
    public string AiExplanation { get; set; } = string.Empty;
    public bool UserOverrode { get; set; }
    public DateTime Timestamp { get; set; }
    public string Username { get; set; } = string.Empty;
}