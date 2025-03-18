import { initAdmin, initKafka } from "./config/config";

const startQueueService = async () => {
    console.log("Starting Queue Service...");
    await initAdmin();
    await initKafka();
    console.log("Queue Service Started ✅");
}

startQueueService().catch(console.error);
