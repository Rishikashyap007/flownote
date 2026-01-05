

export interface Task {
    _id: string,
    title: string,
    content: string,
    status: "todo" | "in-progress" | "done",
    owner: string,
    createdAt: Date,
    updatedAt: Date,
}


export interface CreateTaskPayload {
    title: string,
    content: string,

}
export interface UpdateTaskPayload {
    taskId?: string,
    title: string,
    content: string,
    status?:TaskStatus
}


export type TaskStatus = "todo" | "in-progress" | "done"


export interface TaskListResponse {
    statusCode: number,
    data: Task[],
    message: string,
    status: boolean
}
export interface TaskResponse {
    statusCode: number,
    data: Task,
    message: string,
    status: boolean
}

export interface Note {
    _id: string,
    content: string,
    owner: string,
    taskId?: string,
    createdAt: Date,
    updatedAt: Date,
}

export interface createNotePayload {
    content: string,
    taskId?: string,
}
export interface UpdateNotePayload {
    noteId?: string
    content: string,
}

export interface NoteListResponse {
    statusCode: number,
    data: Note[],
    message: string,
    status: boolean
}
export interface NoteResponse {
    statusCode: number,
    data: Note,
    message: string,
    status: boolean
}

