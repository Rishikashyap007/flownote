class ApiResponse<T> {
  statusCode: number;
  data: T;
  message: string;
  status: boolean;

  constructor(statusCode: number, data: T, message: string = "success") {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.status = statusCode < 400;
  }
}

export { ApiResponse };
