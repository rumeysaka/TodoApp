using System.ComponentModel.DataAnnotations;

namespace Todo.Api.Models;

public class TodoItem
{
    public int Id { get; set; }

    [Required, MinLength(11)]
    public string Title { get; set; } = string.Empty;

    public bool IsDone { get; set; } = false;
    public DateTime? DueAt { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
