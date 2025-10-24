

using Microsoft.EntityFrameworkCore;
using userProfileService.Models;

namespace userProfileService.Services
{
        public interface IPortfolioService
        {
            Task<PortfolioDto?> GetPortfolioByIdAsync(int userId);
        }

        public class PortfolioService : IPortfolioService
        {
            private readonly PortfolioDbContext _db;
            public PortfolioService(PortfolioDbContext db) => _db = db;

            public async Task<PortfolioDto?> GetPortfolioByIdAsync(int userId)
            {
                var user = await _db.UserProfiles.AsNoTracking()
                    .FirstOrDefaultAsync(u => u.Id == userId);
                if (user is null) return null;

                return new PortfolioDto
                {
                    UserProfiles = await _db.UserProfiles
                        .Where(p => p.Id == user.Id).AsNoTracking().ToListAsync(),
                    Projects = await _db.Projects
                        .Where(p => p.UserProfileId == user.Id).AsNoTracking().ToListAsync(),
                    Experiences = await _db.Experiences
                        .Where(e => e.UserProfileId == user.Id).AsNoTracking().ToListAsync(),
                    Skills = await _db.Skills
                        .Where(s => s.UserProfileId == user.Id).AsNoTracking().ToListAsync(),
                    Achievements = await _db.Achievements
                        .Where(a => a.UserProfileId == user.Id).AsNoTracking().ToListAsync()
                };
            }
        }

        public class PortfolioDto
        {
            public IEnumerable<UserProfile> UserProfiles { get; set; }
            public IEnumerable<Project> Projects { get; set; }
            public IEnumerable<Experience> Experiences { get; set; }
            public IEnumerable<Skill> Skills { get; set; }
            public IEnumerable<Achievement> Achievements { get; set; }
        }
    }

