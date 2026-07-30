namespace Ebenia.Models
{
    using Models;
    public class Review
    {
        public int Id { get; set; }

        public int UserId { get; set; }
        public User User { get; set; } = default!;

        public int ProductId { get; set; }
        public Product Product { get; set; } = default!;

        public  Rating  rating { get; set; }        // plain int, 1–5
        public string? Comment { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public enum Rating
        {
            OneStar = 1,
            TwoStars = 2,
            ThreeStars = 3,
            FourStars = 4,
            FiveStars = 5
        }
    }
}
