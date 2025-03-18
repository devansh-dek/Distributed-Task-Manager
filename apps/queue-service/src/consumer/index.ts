import { consumer } from '../config/config'

export const QueueServiceConsumer = async () => {
    await consumer.subscribe({ topic: 'task-topic', fromBeginning: true })

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log({
                value: message.value.toString(),
            })
        },
    })
}