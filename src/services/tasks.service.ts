import { AxiosError } from "axios"
import axiosClient from "./client"
import { CreateTaskPayload, Task, TaskListResponse, TaskResponse, UpdateTaskPayload } from "@/types/task"


export const createTask = async (payload: CreateTaskPayload): Promise<TaskResponse> => {
    try {
        const res = await axiosClient.post('/tasks', payload)
        return res.data;
    } catch (error) {
        console.log(error,"Error while createing from service");
        throw error
        // if (error instanceof Error) {
        //     throw error
        // }
        // throw new Error("Error while creating task")
    }
}

export const getTaskList = async ():Promise<TaskListResponse> => {
    try {
        const res = await axiosClient.get('/tasks')
        // console.log(res,"from service");
        return res.data;
    } catch (error) {
        // if (error instanceof AxiosError) {
            throw error
        // }
        // throw new Error("Error while getting task")
    }
}

export const updateTask = async ({ taskId, ...payload }: UpdateTaskPayload): Promise<TaskResponse> => {
    try {
        const res = await axiosClient.patch(`/tasks/${taskId}`, payload)
        return res.data;
    } catch (error) {
            throw error
        // if (error instanceof AxiosError) {
        // }
        // throw new Error("Error while updating task")
    }
}

export const deleteTask = async (taskId: string):Promise<TaskResponse> => {
    try {
        const res = await axiosClient.delete(`/tasks/${taskId}`)
        return res.data;
    } catch (error) {
            throw error
        // if (error instanceof AxiosError) {
        // }
        // throw new Error("Error while delete task")
    }
}

export const getTask = async (taskId: string):Promise<TaskResponse> => {
    try {
        const res = await axiosClient.get(`/tasks/${taskId}`)
        return res.data;
    } catch (error) {
        throw error
        // if (error instanceof AxiosError) {
        // }
        // throw new Error("Error while get task")
    }
}