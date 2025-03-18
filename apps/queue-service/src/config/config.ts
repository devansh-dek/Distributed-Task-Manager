import { Admin, Kafka } from 'kafkajs'

export const kafkaClient = new Kafka({
    clientId: 'queue-service',
    brokers: ['192.168.29.59:9092']
})


export const producer = kafkaClient.producer()
export const consumer = kafkaClient.consumer({ groupId: 'task-worker' })

let adminInitialized = false

export const initKafka = async () => {
    await producer.connect()
    await consumer.connect()
}

export const initAdmin = async () => {
    if (adminInitialized) {
        return
    }
    
    adminInitialized = true
    
    const admin: Admin = kafkaClient.admin();
    await admin.connect()

    console.log("Kafka Admin: Creating Topics...");
    await admin.createTopics({
        topics: [
            {
                topic: 'task-topic',
                numPartitions: 3,
                replicationFactor: 1
            }
        ]
    })

    console.log("Kafka Admin: Topics Created ✅");
    await admin.disconnect();
}
