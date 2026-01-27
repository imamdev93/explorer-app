import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { FolderController } from "./infrastructure/http/controllers/FolderController";
import { ApiResponse } from "./infrastructure/http/utils/ApiResponse";

const app = new Elysia()
  .use(cors())
  .onError(({ code, set }) => {
    if (code === "NOT_FOUND") {
      set.status = 404;
      return ApiResponse.error("Route not found");
    }

    set.status = 500;
    return ApiResponse.error("Internal Server Error");
  })
  .use(FolderController)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
