namespace Ebenia.Models
{
    using Models;
    public class Order
    {
        public int Id { get; set; }
        public User user { get; set; }
        public Adress adress { get; set; }
        public DateTime order_date { get; set; } = DateTime.Now;
        public OrderStatus status { get; set; }

        public enum OrderStatus
        {
            Pending,
            Confirmed,
            Processing,
            Shipped,
            Delivered,
            Cancelled,
            Refunded,
            Failed
        }


    }
}
/*
 ORDER
------------------------
PK id_order
FK id_user
FK id_shipping_address
order_date
status
total_amount
 */