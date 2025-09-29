using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Todo.Api.Dtos;
using Todo.Api.Models;
using Todo.Api.Services;

namespace Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodosController : ControllerBase
{
    private readonly ITodoRepository _repo;
    private readonly ILogger<TodosController> _logger;

    public TodosController(ITodoRepository repo, ILogger<TodosController> logger)
    {
        _repo = repo;
        _logger = logger;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<TodoViewDto>>> GetAll(CancellationToken ct)
    {
        try
        {
            var items = await _repo.GetAllAsync(ct);
            return Ok(items.Select(TodoViewDto.FromEntity));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error occurred while retrieving all todos");
            return StatusCode(500, new { message = "Failed to retrieve todos. Please try again later." });
        }
    }

    [HttpPost]
    public async Task<ActionResult<TodoViewDto>> Create([FromBody] CreateTodoDto dto, CancellationToken ct)
    {
        try
        {
            if (!ModelState.IsValid)
            {
                var errors = ModelState.Values
                    .SelectMany(v => v.Errors)
                    .Select(e => e.ErrorMessage)
                    .ToList();
                return BadRequest(new { message = "Validation failed", errors });
            }

            if (string.IsNullOrWhiteSpace(dto.Title) || dto.Title.Trim().Length <= 10)
                return BadRequest(new { message = "Task must be longer than 10 characters." });

            if (dto.DueAt.HasValue && dto.DueAt.Value < DateTime.UtcNow)
                return BadRequest(new { message = "Due date cannot be in the past." });

            var entity = new TodoItem
            {
                Title = dto.Title.Trim(),
                DueAt = dto.DueAt
            };

            var created = await _repo.AddAsync(entity, ct);
            var view = TodoViewDto.FromEntity(created);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, view);
        }
        catch (DbUpdateException ex)
        {
            _logger.LogError(ex, "Database error occurred while creating todo");
            return StatusCode(500, new { message = "Failed to create todo due to database error. Please try again." });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Unexpected error occurred while creating todo");
            return StatusCode(500, new { message = "An unexpected error occurred while creating the todo. Please try again later." });
        }
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<TodoViewDto>> GetById([FromRoute] int id, CancellationToken ct)
    {
        try
        {
            var item = await _repo.GetByIdAsync(id, ct);
            if (item is null)
                return NotFound(new { message = $"Todo with ID {id} not found." });

            return Ok(TodoViewDto.FromEntity(item));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error occurred while retrieving todo with ID {TodoId}", id);
            return StatusCode(500, new { message = "Failed to retrieve todo. Please try again later." });
        }
    }

    [HttpPut("{id:int}/toggle-done")]
    public async Task<ActionResult<TodoViewDto>> ToggleDone([FromRoute] int id, CancellationToken ct)
    {
        try
        {
            var updated = await _repo.ToggleDoneAsync(id, ct);
            if (updated is null)
                return NotFound(new { message = $"Todo with ID {id} not found." });

            return Ok(TodoViewDto.FromEntity(updated));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Unexpected error occurred while toggling todo with ID {TodoId}", id);
            return StatusCode(500, new { message = "An unexpected error occurred while updating the todo. Please try again later." });
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete([FromRoute] int id, CancellationToken ct)
    {
        try
        {
            var ok = await _repo.DeleteAsync(id, ct);
            if (!ok)
                return NotFound(new { message = $"Todo with ID {id} not found." });

            return NoContent();
        }
        catch (DbUpdateException ex)
        {
            _logger.LogError(ex, "Database error occurred while deleting todo with ID {TodoId}", id);
            return StatusCode(500, new { message = "Failed to delete todo due to database error. Please try again." });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Unexpected error occurred while deleting todo with ID {TodoId}", id);
            return StatusCode(500, new { message = "An unexpected error occurred while deleting the todo. Please try again later." });
        }
    }
}
