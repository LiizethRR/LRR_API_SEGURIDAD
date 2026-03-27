import {
  ArgumentsHost,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from "@nestjs/common";
import { Request, Response } from "express";

export class AllExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const isHttpException = exception instanceof HttpException;

    const status = isHttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse = isHttpException
      ? exception.getResponse()
      : "Internal Server Error";

    let message: string;
    let errorCode: string | undefined;

    if (typeof exceptionResponse === "string") {
      message = exceptionResponse;
    } else {
      const res = exceptionResponse as any;
      message = res.message || "Internal Server Error";
      errorCode = res.errorCode;
    }

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message,
      errorCode: errorCode || "UNKNOWN_ERROR",
    });
  }
}