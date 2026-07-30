namespace Ebenia.Models
{
    using Models;
    public class StockTransaction
    {
        public int Id { get; set; }
        public Product product { get; set; }
        public Transaction_type transaction_Type { get; set; }
        public uint quantity { get; set; }
        public DateOnly created_at { get; set; }

        public enum Transaction_type
        {
            InitialStock,
            Purchase,
            Sale,
            Return,
            Adjustment,
            Reservation
        }
    }
}
