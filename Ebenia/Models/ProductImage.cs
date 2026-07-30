namespace Ebenia.Models
{
using Models;
public class ProductImage
    {
        public int Id { get; set; }
        public int ProductId { get; set; }
        public Product Produit { get; set; } = default!;
        public string Image_url { get; set; } = default!;
        public uint Display_order { get; set; }
    }
}
