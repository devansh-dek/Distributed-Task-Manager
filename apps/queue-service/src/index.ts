import { KafkaConfig } from "./config/config";

const startQueueService = async () => {
    console.log("Starting Queue Service...");
    const kafkaConfig = new KafkaConfig();
    await kafkaConfig.createTopics();
    await kafkaConfig.consume("task-topic", async (data: any) => {
        console.log("Received Task", data);
    });
    console.log("Queue Service Started ✅");
}

startQueueService().catch(console.error);
