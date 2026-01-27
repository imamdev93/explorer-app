import { Elysia } from "elysia";
import { GetFolderTreeUseCase } from "../../../application/use-cases/GetFolderTreeUseCase";
import { GetFolderDetailsUseCase } from "../../../application/use-cases/GetFolderDetailsUseCase";
import { PrismaFolderRepository } from "../../database/prisma/PrismaFolderRepository";
import { ApiResponse } from "../utils/ApiResponse";

import { SearchFoldersUseCase } from "../../../application/use-cases/SearchFoldersUseCase";

const folderRepository = new PrismaFolderRepository();
const getFolderTree = new GetFolderTreeUseCase(folderRepository);
const getFolderDetails = new GetFolderDetailsUseCase(folderRepository);
const searchFolders = new SearchFoldersUseCase(folderRepository);

export const FolderController = new Elysia({ prefix: "/folders" })
  .get("/", async () => {
    const folders = await getFolderTree.execute();
    return ApiResponse.success(folders);
  })
  .get("/search", async ({ query: { q } }) => {
    if (!q) {
      return ApiResponse.error("not found");
    }
    const folders = await searchFolders.execute(q as string);
    return ApiResponse.success(folders);
  })
  .get("/:id", async ({ params: { id }, set }) => {
    const folder = await getFolderDetails.execute(id);
    if (!folder) {
      set.status = 404;
      return ApiResponse.error("not found");
    }
    return ApiResponse.success(folder);
  });
