using System.ComponentModel.DataAnnotations;

namespace Todo.Api.Dtos;

public record CreateTodoDto([Required, MinLength(11)] string Title, DateTime? DueAt);
