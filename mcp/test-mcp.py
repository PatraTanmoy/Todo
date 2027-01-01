
import asyncio
from fastmcp import Client

async def main():

    async with Client("http://127.0.0.1:8000/mcp") as client:

        # 1. List available tools
        tools = await client.list_tools()

        print("\n========== AVAILABLE MCP TOOLS ==========")

        for tool in tools:
            print("-", tool.name)

        # 2. Get all tasks
        print("\n========== ALL TASKS ==========")

        result = await client.call_tool(
            "get_all_tasks", {}
        )
        print(result)

        # 3. Create a task
        print("\n========== CREATE TASK ==========")

        result = await client.call_tool(
            "create_task",
            {
                "title": "Learn FastMCP",
                "description": "Build an AI-powered Todo application"
            }
        )
        print(result)

        # Get the newly created task ID
        tasks = await client.call_tool(
            "get_all_tasks", {}
        )

        print("\n========== UPDATED TASK LIST ==========")
        print(tasks)

        # 4. Update task status
        print("\n========== UPDATE TASK STATUS ==========")

        result = await client.call_tool(
            "update_task_status",
            {
                "task_id": 4,
                "completed": True
            }
        )
        print(result)

        # 5. Get task statistics
        print("\n========== TASK STATISTICS ==========")

        result = await client.call_tool(
            "get_task_statistics", {}
        )
        print(result)
        # 7. Verify final task list
        print("\n========== FINAL TASK LIST ==========")
        # # 6. Delete task
            # print("\n========== DELETE TASK ==========")

            # result = await client.call_tool(
            #     "delete_task",
            #     {
            #         "task_id": 4
            #     }
            # )
            # print(result)

        result = await client.call_tool(
            "get_all_tasks", {}
        )
        print(result)


asyncio.run(main())
