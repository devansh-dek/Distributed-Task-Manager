import { producer } from "../config/kafka";
import { Task } from "../model/task_model";

export const schedule_tasks = async () => {
    console.log("Running Task Scheduler");

    const tasks = await Task.find({ status: "PENDING" });

    if (tasks.length === 0) {
        console.log("No tasks to schedule");
        return;
    }

    for( const task of tasks) {
        await producer.send({
            topic: "task-worker",
            messages: [
                {
                    value: JSON.stringify({
                        taskId: task._id
                    })
                }
            ]
        });
        console.log(`Scheduling task ${task._id}`);
        task.status = "IN_PROGRESS";
        await task.save();
    }
} 