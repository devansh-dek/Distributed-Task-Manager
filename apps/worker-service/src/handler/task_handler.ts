import { Task } from "../model/task_model";
import { KafkaDLQConfig } from "../config/kafka";
import axios from "axios";
import { logger } from "../utils/logger";

export const process_task = async (task: any) => {
    const { _id: taskId } = task;
    const pending_task = await Task.findById(taskId);
    if (!pending_task) {
        console.log(`Task not found`);
        return;
    }
    try {
        console.log(`Processing task`);
        await new Promise((resolve) => setTimeout(resolve, 5000));
        const { data: pending_task } = await axios.post(
            "http://localhost:3001/api/db/events",
            {
                event: "TASK COMPLETED",
                eventBody: {
                    taskId,
                    status: "IN_PROGRESS"
                }
            }
        );
        logger.info({
            message: "Task completed",
            taskId: task._id,
            event: "TASK COMPLETED",
        });

        return pending_task;
    } catch (error: any) {
        console.error(`❌ Error processing task ${taskId}:`, error.message);
        const { retries, maxRetries } = pending_task
        if (retries < maxRetries) {
            const { data: pending_task } = await axios.post(
                "http://localhost:3001/api/db/events",
                {
                    event: "TASK RETRY",
                    eventBody: {
                        taskId,
                    }
                }
            );
            logger.info({
                message: "Task retry",
                taskId: task._id,
                event: "TASK RETRY",
            });
            return pending_task;
        } else {
            console.log(`Task failed, sending to DLQ`);
            const kafka = new KafkaDLQConfig();
            await kafka.produce([{
                value: JSON.stringify({
                    taskId,
                    reason: error.message,
                    retries,
                    maxRetries
                })
            }]);
            const { data: pending_task } = await axios.post(
                "http://localhost:3001/api/db/events",
                {
                    event: "TASK FAILED",
                    eventBody: {
                        taskId
                    }
                }
            );
            logger.info({
                message: "Task failed",
                taskId: task._id,
                event: "TASK FAILED",
            });
            return pending_task;
        }

    }
}