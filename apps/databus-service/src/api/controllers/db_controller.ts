import { Request, Response } from "express";
import { Task } from "../model/task_model";

const DbController = async (req: Request, res: Response): Promise<any> => {
    try {
        const { event, eventBody }: {
            event: string,
            eventBody: any
        } = req.body
        switch (event) {
            case "TASK CREATED":
                const task = new Task({
                    title: eventBody.title,
                    description: eventBody.description,
                    maxRetries: eventBody.maxRetries,
                })
                await task.save();
                return task;
            case "TASK INPROGRESS":
                const pendingTask = await Task.findById(eventBody.taskId);
                if (!pendingTask) {
                    throw new Error("Task not found");
                }
                pendingTask.status = "IN_PROGRESS";
                pendingTask.save();
            case "TASK COMPLETED":
                const completedTask = await Task.findById(eventBody.taskId);
                if (!completedTask) {
                    throw new Error("Task not found");
                }
                completedTask.status = "COMPLETED";
                completedTask.save();
            case "TASK FAILED":
                const failedTask = await Task.findById(eventBody.taskId);
                if (!failedTask) {
                    throw new Error("Task not found");
                }
                failedTask.status = "FAILED";
                failedTask.save();
                return failedTask;
            case "TASK RETRY":
                const retryTask = await Task.findById(eventBody.taskId);
                if (!retryTask) {
                    throw new Error("Task not found");
                }
                const { retries } = retryTask;
                retryTask.retries = retries + 1;
                retryTask.status = "PENDING";
                await retryTask.save();
                return retryTask;
            default:
                console.log("Event not found");

        }
        res.status(200).json({ message: "Event processed successfully" });
    } catch (error) {
        console.error("Error in DbController:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

export {
    DbController
}