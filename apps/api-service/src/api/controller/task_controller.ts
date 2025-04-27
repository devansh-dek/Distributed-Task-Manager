import { Request, Response } from "express";
import { Task } from "../db/task_model";
import axios from "axios";

export const createTask = async (req: Request, res: Response): Promise<any> => {
    try {
        const { title, description, maxRetries } = req.body;
        const { data: task } = await axios.post("http://localhost:3001/api/db/events", {
            event: "TASK CREATED",
            eventBody: {
                title,
                description,
                maxRetries,
            }
        })
        return res.status(201).json({
            success: true,
            message: "Task created and sent for processing",
            task,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to create task",
            error: (error as Error).message,
        });
    }
}

export const getTaskById = async (req: Request, res: Response): Promise<any> => {
    try {
        const { id } = req.params;

        const task = await Task.findById(id);
        if (!task) {
            return res.status(404).json({ success: false, message: "Task not found" });
        }

        return res.status(200).json({ success: true, task });
    } catch (error) {
        return res.status(500).json({ success: false, message: (error as Error).message });
    }
}
