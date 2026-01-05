// store/types/auth.ts
export interface AuthUser {
  _id: string;
  username: string;
  email: string;
  role: "user" | "admin";
}

export interface LoginResponse {
  statusCode: number,
  data: AuthUser,
  message: string,
  status: boolean
}

export interface registerUserPayload {
  username: string,
  email: string,
  password: string,
}
export interface loginUserPayload {
  email: string,
  password: string,
}
export interface UserStats {
  tasksCount: number,
  notesCount: number,
  completedTaskCount: number,
  pendingTaskCount: number
}
export interface userSatsResponse {
  statusCode: number,
  data: UserStats,
  message: string,
  status: boolean
}