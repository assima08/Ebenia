namespace Ebenia.Models
{
    using Models;
    public class Payment
    {
        public int Id { get; set; }
        public Order order { get; set; } = default!;
        public decimal amount { get; set; }
        public Payment_method payment_method { get; set; }
        public DateTime PaymentDate { get; set; } = DateTime.UtcNow;
        public Payment_status payment_status { get; set; }

        public enum Payment_method
        {
            Cash,
            Interact,
            Visa,
            MasterCard,
            Amex,
            Cheque

        }
        public enum Payment_status
        {
            PENDING,
            AUTHORIZED,
            PAID,
            FAILED,
            DECLINED,
            CANCELLED,
            REFUNDED,
            PARTIALLY_REFUNDED,
            EXPIRED
        }
    }
}
