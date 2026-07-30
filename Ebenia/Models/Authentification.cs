namespace Ebenia.Models
{
    using Models;
    public class Authentification
    {
        public int Id { get; set; }
        public User user { get; set; }
        public string password { get; set; } //password hash
        public AuthProvider provider { get; set; } = AuthProvider.Local;
        public DateTime lastLogin { get; set; }
        public DateTime created_at { get; set; } = DateTime.UtcNow;

        public enum AuthProvider
        {
            Local,
            Google,
            Facebook,
            Microsoft,
            Apple
        }

    }
}
