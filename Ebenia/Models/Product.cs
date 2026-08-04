
namespace Ebenia.Models
{ using Ebenia.Models;
    public class Product
    {
        public int Id { get; set; }
        public int CategoryId { get; set; }
        public Category? categorie { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public decimal  Price { get; set; }
        public uint Quantity { get; set; }

    }
}
/*
 PRODUCT
------------------------
PK id_product
FK id_category
name
description
price
stock_quantity
main_image
is_active
created_at
updated_at
 */