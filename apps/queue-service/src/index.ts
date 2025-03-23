import { KafkaConfig } from "./config/config";

const startQueueService = async () => {
    console.log("Starting Queue Service...");
    const kafkaConfig = new KafkaConfig();
    console.log("Queue Service Started ✅");
}

startQueueService().catch(console.error);
