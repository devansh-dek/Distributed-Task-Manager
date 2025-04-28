import axios from "axios";
import { KafkaConfig } from "../config/kafka";
import { Task } from "../model/task_model";
import { logger } from "../utils/logger";

export const schedule_tasks = async () => {
    const tasks = await Task.find({ status: "PENDING" });

    if (tasks.length === 0) {
        console.log("No tasks to schedule");
        return;
    }

    const kafkaConfig = new KafkaConfig();

    for (const task of tasks) {
        try {
            logger.info({
                message: "Scheduling task",
                taskId: task._id,
                event: "SCHEDULING TASK",
            });
            await axios.post("http://localhost:3001/api/db/events", {
                event: "TASK INPROGRESS",
                eventBody: {
                    taskId: task._id,
                }
            })
            logger.info({
                message: "Producing task to Kafka",
                taskId: task._id,
                event: "PRODUCING TASK TO KAFKA",
            });
            await kafkaConfig.produce("task-topic", task);
        } catch (error) {
            logger.error({
                message: "Error scheduling task",
                taskId: task._id,
            });   
        }
    }
} 