namespace Ebenia.Models
{
    public class User
    {
        public int Id  { get; set; }
        public string Name { get; set; }

        public string LastName {  get; set; }

        public string Email { get; set; }

        public UserRole role { get; set; }
        public DateOnly create_at { get; set; }
        public bool is_active { get; set; }

        public enum UserRole
        {
            Customer,
            Admin,
            Manager,
            Support
        }
    }
}
