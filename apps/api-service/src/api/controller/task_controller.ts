import { Request, Response } from "express";

export const createTask = async (req: Request, res: Response) => {
    res.send('Create task');
}

export const getTaskById = async (req: Request, res: Response) => {
    res.send('Get task by id');
}
