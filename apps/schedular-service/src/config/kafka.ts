import { Kafka } from 'kafkajs'

export const kafkaClient = new Kafka({
    clientId: 'queue-service',
    brokers: ['192.168.29.59:9092']
})


export const producer = kafkaClient.producer()

export const initKafka = async () => {
    await producer.connect()
}