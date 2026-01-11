import type { IFolderRepository } from "../../domain/repositories/IFolderRepository";
import { Folder } from "../../domain/entities/Folder";

export class GetFolderDetailsUseCase {
  constructor(private folderRepository: IFolderRepository) {}

  async execute(id: string): Promise<Folder | null> {
    return this.folderRepository.getFolderById(id);
  }
}
