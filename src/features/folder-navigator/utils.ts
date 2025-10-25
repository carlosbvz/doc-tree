import { FolderData, DataType, FileItem, FolderItem } from "./types";

export function getItemType(item: FolderData): DataType | undefined {
  if ((item as FileItem)?.type) return "file";
  if ((item as FolderItem)?.data) return "folder";
}