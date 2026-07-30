namespace Ebenia.Models
{
    public class Adress
    {
        public int Id { get; set; }
        public int Numero_civique { get; set; }
        public string Rue {  get; set; }
        public string Ville { get; set; }
        public string Code_postal { get; set; } //passer par la validation
        public string Pays { get; set; }

        public  Adress_type Type  { get; set; }

        public enum Adress_type
        {
            billing,
            shipping,
            other
        }

    }
}
