using System;
using System.ComponentModel.DataAnnotations;


namespace userProfileService.Models
{
    public class UserProfile
    {
        [Key] public int Id { get; set; }
        [Required, MaxLength(256)] public string Email { get; set; }
        [MaxLength(200)] public string FullName { get; set; }
        public string Bio { get; set; }
        public string Domain { get; set; }
        public string Location { get; set; }
        public string Headline { get; set; }
        [MaxLength(500)]
        public string? Photo { get; set; }

        [MaxLength(500)]
        public string? Video { get; set; }
    }

    public class Project
    {
        [Key] public int Id { get; set; }
        public int UserProfileId { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public string Url { get; set; }
        public string TechStack { get; set; }
        public DateTime? StartedAt { get; set; }
        public DateTime? EndedAt { get; set; }
        public UserProfile UserProfile { get; set; }
    }

    public class Experience
    {
        [Key] public int Id { get; set; }
        public int UserProfileId { get; set; }
        public string Title { get; set; }
        public string Company { get; set; }
        public string Description { get; set; }
        public DateTime From { get; set; }
        public DateTime? To { get; set; }
        public bool IsCurrent { get; set; }
        public UserProfile UserProfile { get; set; }
    }

    public class Skill
    {
        [Key] public int Id { get; set; }
        public int UserProfileId { get; set; }
        public string Name { get; set; }
        public int? Proficiency { get; set; }
        public UserProfile UserProfile { get; set; }
    }

    public class Achievement
    {
        [Key] public int Id { get; set; }
        public int UserProfileId { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public DateTime? Date { get; set; }
        public UserProfile UserProfile { get; set; }
    }
}
