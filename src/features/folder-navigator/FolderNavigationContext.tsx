"use client";
import { FolderData, FileItem, FileType, FolderItem } from "./types";
import { createContext, useContext, useState, useMemo } from "react";
import { generateId, addItemToTree, findItemById, isDuplicateName, validateFileName } from "./utils";

type FolderContextType = {
  selectedItem?: FolderData
  data: FolderData[];
  handleOnSelectItem: (data: FolderData) => void
  handleFileToFolder: (data: FileItem) => void
  handleAddFile: (parentId: string | null, fileName: string, fileType: FileType) => void
  handleAddFolder: (parentId: string | null, folderName: string) => void
};

const DEFAULT_CONTEXT_DATA = { 
  data: [], 
  handleOnSelectItem: (data: FolderData) => {},
  handleFileToFolder: (data: FileItem) => {},
  handleAddFile: (parentId: string | null, fileName: string, fileType: FileType) => {},
  handleAddFolder: (parentId: string | null, folderName: string) => {}
}
const FolderContext = createContext<FolderContextType>(DEFAULT_CONTEXT_DATA);

type FolderProviderProps = {
  children: React.ReactNode;
  data: FolderData[];
};
export function FolderProvider(props: Readonly<FolderProviderProps>) {
  const { children, data } = props;

  const [foldersData, setFoldersData] = useState<FolderData[]>(data)
  const [selectedItem, setSelectedItem] = useState<FolderData>()

  // Handlers
  const handleOnSelectItem = (item: FolderData) => {
    console.log("selected Item: ", item)
    setSelectedItem(item)
  }

  const handleFileToFolder = (file: FileItem) => {
    const newFolder: FolderItem = {
      id: file.id,
      name: file.name,
      data: []
    };
    setFoldersData(prevData => updateItemInTree(prevData, file.id, () => newFolder));
    console.log('File converted to folder:', newFolder);
  }

  const handleAddFile = (parentId: string | null, fileName: string, fileType: FileType) => {
    // Enhanced validation
    const validation = validateFileName(fileName);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    const trimmedName = fileName.trim();

    // Check for duplicates in the target folder
    const targetFolder = parentId ? findItemById(foldersData, parentId) : null;
    const targetItems = targetFolder && 'data' in targetFolder ? targetFolder.data : foldersData;
    
    if (isDuplicateName(targetItems, trimmedName)) {
      alert('A file with this name already exists in this folder');
      return;
    }

    // Create new file
    const newFile: FileItem = {
      id: generateId(),
      name: trimmedName,
      type: fileType
    };

    // Add to tree immutably
    setFoldersData(prevData => addItemToTree(prevData, parentId, newFile));
    
    console.log('File added:', newFile);
  }

  const handleAddFolder = (parentId: string | null, folderName: string) => {
    // Enhanced validation
    const validation = validateFileName(folderName);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    const trimmedName = folderName.trim();

    // Check for duplicates in the target folder
    const targetFolder = parentId ? findItemById(foldersData, parentId) : null;
    const targetItems = targetFolder && 'data' in targetFolder ? targetFolder.data : foldersData;
    
    if (isDuplicateName(targetItems, trimmedName)) {
      alert('A folder with this name already exists in this folder');
      return;
    }

    // Create new folder
    const newFolder: FolderItem = {
      id: generateId(),
      name: trimmedName,
      data: []
    };

    // Add to tree immutably
    setFoldersData(prevData => addItemToTree(prevData, parentId, newFolder));
    
    console.log('Folder added:', newFolder);
  }

  const value = useMemo(() => {
    return {
      data: foldersData,
      selectedItem,
      handleOnSelectItem,
      handleFileToFolder,
      handleAddFile,
      handleAddFolder
    }
  }, [foldersData, selectedItem])

  return (
    <FolderContext.Provider value={value}>{children}</FolderContext.Provider>
  );
}

export function useFolderContext() {
  const context = useContext(FolderContext);
  if (context === undefined) {
    throw new Error("Folder Context must be used within Folder Provider");
  }

  return context;
}
