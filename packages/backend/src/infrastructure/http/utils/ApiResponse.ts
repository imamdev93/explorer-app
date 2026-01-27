export class ApiResponse {
  static success(data: any, message: string = "success") {
    return {
      message,
      data,
    };
  }

  static error(message: string) {
    return {
      error: message,
    };
  }
}
