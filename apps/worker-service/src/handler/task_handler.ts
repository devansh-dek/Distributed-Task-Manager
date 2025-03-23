export const process_task = async (task: any) => {
    try {
        console.log(`Processing task`);
        setTimeout(() => {
            console.log(task);
        }, 5000);
        console.log(`Task processed`);
        return task;
    } catch (error) {
        console.error(error);
    }
}