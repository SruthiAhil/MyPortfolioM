using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using userProfileService.Services;

namespace userProfileService.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PortfolioController : ControllerBase
    {
        private readonly IPortfolioService _svc;
        public PortfolioController(IPortfolioService svc) => _svc = svc;

        // GET api/portfolio/by-id/5
        [HttpGet("by-id/{userId:int}")]
        [AllowAnonymous]
        public async Task<IActionResult> GetPortfolioById(int userId)
        {
            var result = await _svc.GetPortfolioByIdAsync(userId);
            if (result == null) return NotFound($"UserProfile with ID {userId} not found.");
            return Ok(result);
        }
    }
}
