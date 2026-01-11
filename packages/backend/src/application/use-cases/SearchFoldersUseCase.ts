import type { IFolderRepository } from "../../domain/repositories/IFolderRepository";
import { Folder } from "../../domain/entities/Folder";

export class SearchFoldersUseCase {
  constructor(private folderRepository: IFolderRepository) {}

  async execute(query: string): Promise<Folder[]> {
    return this.folderRepository.searchFolders(query);
  }
}
