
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

