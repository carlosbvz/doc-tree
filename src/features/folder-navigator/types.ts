
type FileType = 'pdf' | 'docx'
export type DataType = 'folder' | 'file'

export type FolderData = FolderItem | FileItem

export type FileItem = {
  id: string
  name: string
  type: FileType
}

export type FolderItem = {
  id: string
  name: string
  data: FolderData[]
}

/**
 * Type guard to check if an item is a folder
 */
export function isFolder(item: FolderData): item is FolderItem {
  return 'data' in item;
}

/**
 * Type guard to check if an item is a file
 */
export function isFile(item: FolderData): item is FileItem {
  return 'type' in item;
}

