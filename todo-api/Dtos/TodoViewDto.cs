using Todo.Api.Models;

namespace Todo.Api.Dtos;

public record TodoViewDto(int Id, string Title, bool IsDone, DateTime? DueAt, DateTime CreatedAt)
{
    public static TodoViewDto FromEntity(TodoItem t) =>
        new(t.Id, t.Title, t.IsDone, t.DueAt, t.CreatedAt);
}
