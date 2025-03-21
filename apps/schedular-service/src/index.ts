import { connectToDatabase } from "./config/database";
import { initKafka } from "./config/kafka";
import cron  from "node-cron"
import { schedule_tasks } from "./schedular/schedular";


initKafka().then(() => {
    console.log("Kafka connected");
});

connectToDatabase().then(() => {
    console.log("Database connected");
});


cron.schedule('*/5 * * * * *', async () => {
    console.log('Running Task Scheduler');
    await schedule_tasks();
});