
from fastmcp import FastMCP
import httpx

mcp = FastMCP("Todo Management Server")

API = "http://localhost:5000/api"


# Helper function for API requests
async def api_request(method, endpoint, data=None):
    async with httpx.AsyncClient(timeout=10.0) as client:
        response = await client.request(
            method,
            f"{API}{endpoint}",
            json=data
        )

        response.raise_for_status()

        return response.json()


# TOOL 1: Get all tasks
@mcp.tool
async def get_all_tasks() -> list:
    """Get all tasks from the Todo application."""

    return await api_request("GET", "/tasks")


# TOOL 2: Create a task
@mcp.tool
async def create_task(title: str, description: str = "") -> dict:
    """Create a new Todo task with a title and description."""

    return await api_request(
        "POST",
        "/tasks",
        {
            "title": title,
            "description": description
        }
    )


# TOOL 3: Update a task
@mcp.tool
async def update_task(
    task_id: int,
    title: str,
    description: str = ""
) -> dict:
    """Update the title and description of an existing task."""

    return await api_request(
        "PUT",
        f"/tasks/{task_id}",
        {
            "title": title,
            "description": description
        }
    )


# TOOL 4: Mark task completed or pending
@mcp.tool
async def update_task_status(
    task_id: int,
    completed: bool
) -> dict:
    """Mark a task as completed or pending."""

    return await api_request(
        "PATCH",
        f"/tasks/{task_id}/status",
        {
            "completed": completed
        }
    )


# # TOOL 5: Delete a task
# @mcp.tool
# async def delete_task(task_id: int) -> dict:
#     """Delete a task using its ID."""

#     return await api_request(
#         "DELETE",
#         f"/tasks/{task_id}"
#     )


# TOOL 6: Get task statistics
@mcp.tool
async def get_task_statistics() -> dict:
    """Get total, completed and pending task counts."""

    return await api_request("GET", "/stats")


if __name__ == "__main__":
    mcp.run(
        transport="http",
        host="127.0.0.1",
        port=8000
    )
