
import { ApiError } from "@/lib/response/ApiError"
import axiosClient from "./client"
import { createNotePayload, NoteListResponse, NoteResponse, UpdateNotePayload } from "@/types/task"



export const createNote = async (payload: createNotePayload): Promise<NoteResponse> => {
    try {
        const res = await axiosClient.post('/notes', payload)
        return res.data
    } catch (error) {
        throw (error as ApiError).message;
    }
}
export const getNotes = async (params: { taskId?: string, type?: string }): Promise<NoteListResponse> => {
    try {
        const res = await axiosClient.get(`/notes`, {
            params
        })
        return res.data
    } catch (error) {
        throw (error as ApiError).message;
    }
}
export const updateNote = async ({ noteId, ...payload }: UpdateNotePayload): Promise<NoteResponse> => {
    try {
        const res = await axiosClient.patch(`/notes/${noteId}`, payload)
        return res.data
    } catch (error) {
        throw (error as ApiError).message;
    }
}
export const deleteNote = async (noteId: string) => {
    try {
        const res = await axiosClient.delete(`/notes/${noteId}`)
        return res.data
    } catch (error) {
        throw (error as ApiError).message
    }
}
export const getNoteById = async (noteId: string): Promise<NoteResponse> => {
    try {
        const res = await axiosClient.get(`/notes/${noteId}`)
        return res.data
    } catch (error) {
        throw (error as ApiError).message;
    }
}