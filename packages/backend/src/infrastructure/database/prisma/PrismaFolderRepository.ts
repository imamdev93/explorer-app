import type { IFolderRepository } from "../../../domain/repositories/IFolderRepository";
import { Folder } from "../../../domain/entities/Folder";
import { prisma } from "./client";
import type { Folder as PrismaFolder } from "@prisma/client";

export class PrismaFolderRepository implements IFolderRepository {
  async getAllFolders(): Promise<Folder[]> {
    const folders = await prisma.folder.findMany();
    return folders.map(
      (f: PrismaFolder) => new Folder(f.id, f.name, f.parentId)
    );
  }

  async getRootFolders(): Promise<Folder[]> {
    const folders = await prisma.folder.findMany({
      where: { parentId: null },
    });
    return folders.map(
      (f: PrismaFolder) => new Folder(f.id, f.name, f.parentId)
    );
  }

  async getFolderById(id: string): Promise<Folder | null> {
    const folder = await prisma.folder.findUnique({
      where: { id },
      include: {
        children: true,
      },
    });

    if (!folder) return null;

    return new Folder(
      folder.id,
      folder.name,
      folder.parentId,
      folder.children.map(
        (c: PrismaFolder) => new Folder(c.id, c.name, c.parentId)
      )
    );
  }

  async searchFolders(query: string): Promise<Folder[]> {
    const folders = await prisma.folder.findMany({
      where: {
        name: {
          contains: query,
          mode: "insensitive",
        },
      },
    });
    return folders.map(
      (f: PrismaFolder) => new Folder(f.id, f.name, f.parentId)
    );
  }
}
