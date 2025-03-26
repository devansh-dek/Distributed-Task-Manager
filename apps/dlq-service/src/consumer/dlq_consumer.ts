import { KafkaDLQConfig } from "../config/kafka";

export const DLQConsumer = () => {
    console.log("Starting DLQ Consumer...");
    const kafka = new KafkaDLQConfig();
    kafka.consumer.connect();
    kafka.consumer.subscribe({ topic: 'dlq-topic' });
    kafka.consumer.run({
        eachMessage: async ({ topic, partition, message }: any) => {
            console.log(`DLQ Message: ${message.value.toString()}`);
        }
    });
}