import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { FolderController } from "./infrastructure/http/controllers/FolderController";

const app = new Elysia().use(cors()).use(FolderController).listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
