using Microsoft.AspNetCore.Mvc;

namespace Ebenia.Controllers
{
    public class AboutController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
