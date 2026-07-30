namespace Ebenia.Models
{
    using Models;
    public class OrderItem
    {
        public int Id { get; set; }
        public Product product { get; set; } = default!;
        public Order order { get; set; } = default!;
        public uint Quantuty { get; set; }
        public decimal Price { get; set; }

    }
}
