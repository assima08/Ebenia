namespace Ebenia.Models
{
    using Models;
    public class Inventory
    {
        public int Id { get; set; }
        public Product product { get; set; }
        public uint quantity_on_hand { get; set; }
        public uint quantity_reserved { get; set; }
        public uint reorder_level { get; set; }
        public uint allow_backorder { get; set; }
        public DateOnly updated_at { get; set; }


    }
}
