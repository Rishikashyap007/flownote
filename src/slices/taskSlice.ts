import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CreateTaskPayload, Task, TaskResponse, UpdateTaskPayload } from "@/types/task";
import { createTask, deleteTask, getTaskList, updateTask } from "@/services/tasks.service";
import { AxiosError } from "axios";
import { ApiError } from "@/lib/response/ApiError";

interface TaskState {
    taskList: Task[],
    loading: boolean,
    error: ApiError | null
}

const initialState: TaskState = {
    taskList: [],
    loading: false,
    error: null
}

export const getTasksThunk = createAsyncThunk<Task[], void>("/get-tasks", async (_, thunkAPI) => {
    try {
        const res = await getTaskList()
        console.log(res, "in slove");
        return res.data
    } catch (error) {
        // console.log(error, "error in thunk");
        // if (error instanceof AxiosError) {
        //     return thunkAPI.rejectWithValue(error.message || "Login failed")
        // }
        return thunkAPI.rejectWithValue((error as ApiError).message);
    }
})

export const createTaskThunk = createAsyncThunk<Task, CreateTaskPayload>("/create-tasks", async (taskFormData, thunkAPI) => {
    try {
        const res = await createTask(taskFormData)
        return res.data;
    } catch (error) {
        // console.log(error.message, "error in thunk");
        if (error instanceof AxiosError) {
            return thunkAPI.rejectWithValue(error.message || "Login failed")
        }
        return thunkAPI.rejectWithValue((error as ApiError).message || "Unexpected error");
    }
})

export const updateTaskThunk = createAsyncThunk<Task, UpdateTaskPayload>("/update-task",
    async (taskFormData, thunkAPI) => {
        try {
            const res = await updateTask(taskFormData)
            return res.data
        } catch (error) {
            if (error instanceof AxiosError) {
                return thunkAPI.rejectWithValue(error.message || "Login failed")
            }
            return thunkAPI.rejectWithValue((error as ApiError).message || "Unexpected error");
        }
    })

export const deleteTaskThunk = createAsyncThunk<Task, string>("/delete-task", async (taskId: string, thunkAPI) => {
    try {
        const res = await deleteTask(taskId)
        return res.data
    } catch (error) {
        if (error instanceof AxiosError) {
            return thunkAPI.rejectWithValue(error.message || "Login failed")
        }
        return thunkAPI.rejectWithValue((error as ApiError).message || "Unexpected error");
    }
})

const taskSlice = createSlice({
    name: "tasks",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getTasksThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(getTasksThunk.fulfilled, (state, action) => {
                state.loading = false;
                console.log(action.payload, "from task slice payload");
                state.taskList = action.payload
            })
            .addCase(getTasksThunk.rejected, (state, action) => {
                state.loading = false;
                // console.log(action.payload,"Error while get task in slice");
                state.error = action.payload as ApiError | null
            })
            // create Task
            .addCase(createTaskThunk.fulfilled, (state, action) => {
                state.taskList.unshift(action.payload);
            })
            // update task 
            .addCase(updateTaskThunk.fulfilled, (state, action) => {
                const index = state.taskList.findIndex(
                    task => task._id === action.payload._id
                );
                if (index !== -1) {
                    state.taskList[index] = action.payload;
                }
            })
            // delete task
            .addCase(deleteTaskThunk.fulfilled, (state, action) => {
                state.taskList = state.taskList.filter(
                    task => task._id !== action.payload._id
                );
            })
    }
})

export default taskSlice.reducer;