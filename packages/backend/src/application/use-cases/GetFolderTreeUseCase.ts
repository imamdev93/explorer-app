import type { IFolderRepository } from "../../domain/repositories/IFolderRepository";
import { Folder } from "../../domain/entities/Folder";

export class GetFolderTreeUseCase {
  constructor(private folderRepository: IFolderRepository) {}

  async execute(): Promise<Folder[]> {
    const allFolders = await this.folderRepository.getAllFolders();
    return this.buildTree(allFolders);
  }

  private buildTree(folders: Folder[]): Folder[] {
    const map = new Map<string, Folder>();
    const roots: Folder[] = [];

    // Initialize map with new instances to avoid mutating original references if needed
    // And ensure children/files arrays are initialized
    folders.forEach((f) => {
      // We're reconstructing the object to mutable structure for tree building
      // The Entity is readonly, but for the tree response we might need a DTO or just cast it.
      // Let's create a DTO-like structure or just rely on the fact that we can construct new Folders.
      // Since Folder properties are readonly, we have to create new instances.
      // But wait, the children property is in the constructor.
      // It's recursive.
      map.set(f.id, new Folder(f.id, f.name, f.parentId, []));
    });

    folders.forEach((f) => {
      const node = map.get(f.id);
      if (f.parentId && map.has(f.parentId)) {
        const parent = map.get(f.parentId);
        parent?.children?.push(node!);
      } else {
        roots.push(node!);
      }
    });

    return roots;
  }
}
