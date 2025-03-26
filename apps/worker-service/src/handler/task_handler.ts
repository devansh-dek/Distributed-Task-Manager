import { Task } from "../model/task_model";

export const process_task = async (task: any) => {
    try {
        console.log(`Processing task`);
        const { _id: taskId } = task;
        const pending_task = await Task.findById(taskId);
        if (!pending_task) {
            console.log(`Task not found`);
            return;
        }
        setTimeout(() => {
            console.log(`Task completed`);
        }, 5000);
        pending_task.status = "COMPLETED";
        await pending_task.save();
        console.log(`Task processed`);
        return pending_task;
    } catch (error) {
        console.error(error);
    }
}