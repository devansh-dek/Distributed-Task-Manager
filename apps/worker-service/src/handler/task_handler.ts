import { Task } from "../model/task_model";
import { KafkaDLQConfig } from "../config/kafka";

export const process_task = async (task: any) => {
    const { _id: taskId } = task;
    const pending_task = await Task.findById(taskId);
    if (!pending_task) {
        console.log(`Task not found`);
        return;
    }
    try {
        console.log(`Processing task`);
        throw new Error("Task failed");
        // await new Promise((resolve) => setTimeout(resolve, 5000));
        // pending_task.status = "COMPLETED";
        // await pending_task.save();
        // console.log(`Task processed`);
        // return pending_task;
    } catch (error: any) {
        console.error(`❌ Error processing task ${taskId}:`, error.message);
        const { retries, maxRetries } = pending_task
        if (retries < maxRetries) {
            console.log(`Task failed, retrying`);
            pending_task.retries = retries + 1;
            pending_task.status = "PENDING";
            await pending_task.save();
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
            pending_task.status = "FAILED";
            await pending_task.save();
            return pending_task;
        }

    }
}