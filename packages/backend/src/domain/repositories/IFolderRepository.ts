import { Folder } from "../entities/Folder";

export interface IFolderRepository {
  getAllFolders(): Promise<Folder[]>;
  getRootFolders(): Promise<Folder[]>;
  getFolderById(id: string): Promise<Folder | null>;
  searchFolders(query: string): Promise<Folder[]>;
}
