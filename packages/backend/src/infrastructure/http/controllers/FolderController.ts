import { Elysia } from "elysia";
import { GetFolderTreeUseCase } from "../../../application/use-cases/GetFolderTreeUseCase";
import { GetFolderDetailsUseCase } from "../../../application/use-cases/GetFolderDetailsUseCase";
import { PrismaFolderRepository } from "../../database/prisma/PrismaFolderRepository";

import { SearchFoldersUseCase } from "../../../application/use-cases/SearchFoldersUseCase";

const folderRepository = new PrismaFolderRepository();
const getFolderTree = new GetFolderTreeUseCase(folderRepository);
const getFolderDetails = new GetFolderDetailsUseCase(folderRepository);
const searchFolders = new SearchFoldersUseCase(folderRepository);

export const FolderController = new Elysia({ prefix: "/folders" })
  .get("/", async () => {
    return await getFolderTree.execute();
  })
  .get("/search", async ({ query: { q } }) => {
    if (!q) return [];
    return await searchFolders.execute(q as string);
  })
  .get("/:id", async ({ params: { id } }) => {
    const folder = await getFolderDetails.execute(id);
    return folder ? { ...folder } : null;
  });
