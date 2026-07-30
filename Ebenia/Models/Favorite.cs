namespace Ebenia.Models
{
    using Models
;    public class Favorite
    {
        public int Id { get; set; }
        public User user { get; set; }
        public Product product { get; set; }
        public DateOnly created_at { get; set; }  
    }
}
