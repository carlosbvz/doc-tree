"use client";
import {  FolderData, FileItem } from "../../features/folder-navigator/index";
import { createContext, useContext, useState, useMemo } from "react";

type FolderContextType = {
  selectedItem?: FolderData
  data: FolderData[];
  handleOnSelectItem: (data:FolderData) => void
  handleFileToFolder: (data: FileItem) => void
};

const DEFAULT_CONTEXT_DATA = { 
  data: [], 
  handleOnSelectItem: (data: FolderData) => {},
  handleFileToFolder: (data: FileItem) => {}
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
    const id = file.id

    console.log("file")
  }


  const value = useMemo(() => {
    return {
      data: foldersData,
      selectedItem,
      handleOnSelectItem,
      handleFileToFolder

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
