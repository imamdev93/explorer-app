import { describe, expect, it, mock } from "bun:test";
import { GetFolderDetailsUseCase } from "./GetFolderDetailsUseCase";
import { GetFolderTreeUseCase } from "./GetFolderTreeUseCase";
import { SearchFoldersUseCase } from "./SearchFoldersUseCase";
import { Folder } from "../../domain/entities/Folder";
import type { IFolderRepository } from "../../domain/repositories/IFolderRepository";

// Mock Repository
const mockFolderRepository = {
  getFolderById: mock(),
  getAllFolders: mock(),
  searchFolders: mock(),
  createFolder: mock(),
  updateFolder: mock(),
  deleteFolder: mock(),
} as unknown as IFolderRepository;

describe("GetFolderDetailsUseCase", () => {
  it("should return folder details when found", async () => {
    const folder = new Folder("1", "Root", null);
    (mockFolderRepository.getFolderById as any).mockResolvedValue(folder);

    const useCase = new GetFolderDetailsUseCase(mockFolderRepository);
    const result = await useCase.execute("1");

    expect(result).toEqual(folder);
    expect(mockFolderRepository.getFolderById).toHaveBeenCalledWith("1");
  });

  it("should return null when folder not found", async () => {
    (mockFolderRepository.getFolderById as any).mockResolvedValue(null);

    const useCase = new GetFolderDetailsUseCase(mockFolderRepository);
    const result = await useCase.execute("999");

    expect(result).toBeNull();
    expect(mockFolderRepository.getFolderById).toHaveBeenCalledWith("999");
  });
});

describe("GetFolderTreeUseCase", () => {
  it("should return a folder tree structure", async () => {
    const folders = [
      new Folder("1", "Root", null),
      new Folder("2", "Child", "1"),
      new Folder("3", "Grandchild", "2"),
    ];
    (mockFolderRepository.getAllFolders as any).mockResolvedValue(folders);

    const useCase = new GetFolderTreeUseCase(mockFolderRepository);
    const result = await useCase.execute();

    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe("1");
    expect(result[0]?.children).toHaveLength(1);
    expect(result[0]?.children![0]?.id).toBe("2");
    expect(result[0]?.children![0]?.children).toHaveLength(1);
    expect(result[0]?.children![0]?.children![0]?.id).toBe("3");
  });

  it("should handle multiple root folders", async () => {
    const folders = [
      new Folder("1", "Root 1", null),
      new Folder("2", "Root 2", null),
    ];
    (mockFolderRepository.getAllFolders as any).mockResolvedValue(folders);

    const useCase = new GetFolderTreeUseCase(mockFolderRepository);
    const result = await useCase.execute();

    expect(result).toHaveLength(2);
  });
});

describe("SearchFoldersUseCase", () => {
  it("should return matching folders", async () => {
    const folders = [new Folder("1", "Specific Folder", null)];
    (mockFolderRepository.searchFolders as any).mockResolvedValue(folders);

    const useCase = new SearchFoldersUseCase(mockFolderRepository);
    const result = await useCase.execute("Specific");

    expect(result).toEqual(folders);
    expect(mockFolderRepository.searchFolders).toHaveBeenCalledWith("Specific");
  });
});
