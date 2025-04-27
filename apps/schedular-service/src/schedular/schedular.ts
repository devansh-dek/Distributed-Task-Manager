import axios from "axios";
import { KafkaConfig } from "../config/kafka";
import { Task } from "../model/task_model";

export const schedule_tasks = async () => {
    const tasks = await Task.find({ status: "PENDING" });

    if (tasks.length === 0) {
        console.log("No tasks to schedule");
        return;
    }

    const kafkaConfig = new KafkaConfig();

    for( const task of tasks) {
        await axios.post("http://localhost:3001/api/db/events", {
            event: "TASK INPROGRESS",
            eventBody: {
                taskId: task._id,
            }
        })
        await kafkaConfig.produce("task-topic", task);
    }
} 