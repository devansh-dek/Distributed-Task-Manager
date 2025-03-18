import { producer } from "../config/config";


export const QueueServiceProducer = async (task: any) => {
    console.log("Queue Service: Sending Task to Worker...");
    await producer.send({
        topic: 'task-worker',
        messages: [
            { value: JSON.stringify(task) }
        ]
    })
    console.log("Queue Service: Task Sent ✅");
};