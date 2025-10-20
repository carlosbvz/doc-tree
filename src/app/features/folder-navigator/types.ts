type FileType = 'pdf' | 'docx'

export type FileItem = {
  id: string
  name: string
  type: FileType
}


export type Folder = {
  id: string
  data: Folder[] | FileItem[]
}

