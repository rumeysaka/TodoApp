using Microsoft.EntityFrameworkCore;
using Todo.Api.Data;
using Todo.Api.Models;

namespace Todo.Api.Services;

public class SqliteTodoRepository : ITodoRepository
{
    private readonly TodoDb _db;

    public SqliteTodoRepository(TodoDb db) => _db = db;

    public async Task<IReadOnlyList<TodoItem>> GetAllAsync(CancellationToken ct = default)
    {
        var list = await _db.Todos
            .OrderBy(t => t.IsDone)
            .ThenBy(t => t.DueAt.HasValue ? 0 : 1)
            .ThenBy(t => t.DueAt)
            .ToListAsync(ct);

        return list.AsReadOnly();
    }

    public Task<TodoItem?> GetByIdAsync(int id, CancellationToken ct = default)
        => _db.Todos.FirstOrDefaultAsync(t => t.Id == id, ct);

    public async Task<TodoItem> AddAsync(TodoItem item, CancellationToken ct = default)
    {
        _db.Todos.Add(item);
        await _db.SaveChangesAsync(ct);
        return item;
    }

    public async Task<TodoItem?> ToggleDoneAsync(int id, CancellationToken ct = default)
    {
        var item = await _db.Todos.FindAsync(new object?[] { id }, ct);
        if (item is null) return null;

        item.IsDone = !item.IsDone;
        await _db.SaveChangesAsync(ct);
        return item;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct = default)
    {
        var item = await _db.Todos.FindAsync(new object?[] { id }, ct);
        if (item is null) return false;

        _db.Todos.Remove(item);
        await _db.SaveChangesAsync(ct);
        return true;
    }
}
