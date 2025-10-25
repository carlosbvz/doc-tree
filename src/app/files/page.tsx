import { NavPanel, FolderData } from "../../features/folder-navigator/index";
import { FolderProvider } from "../../features/folder-navigator/FolderNavigationContext";

const mockData: FolderData[] = [
  {
    // folder
    id: "f0",
    name: "Folder 0",
    data: [
      {
        id: "file 1",
        name: "I am just a file",
        type: "docx",
      },
      {
        id: "file 2",
        name: "Another File v2",
        type: "docx",
      },
      {
        id: "file 3",
        name: "Third file over here",
        type: "docx",
      },
      {
        // folder
        id: "f-nested",
        name: "Nested Folder",
        data: [
          {
            id: "nested file 1",
            name: "I am just a file",
            type: "docx",
          },
          {
            id: "nested file 2",
            name: "Another File v2",
            type: "docx",
          },
          {
            id: "nested file 3",
            name: "Third file over here",
            type: "docx",
          },
        ],
      },
    ],
  },
  {
    // folder
    id: "f1",
    name: "Folder 1",
    data: [
      {
        id: "file 4",
        name: "file 4",
        type: "docx",
      },
      {
        id: "file 5",
        name: "Another File v5",
        type: "docx",
      },
      {
        id: "file 6",
        name: "Third file over here f6",
        type: "docx",
      },
    ],
  },
  {
    // file
    id: "file-id",
    name: "plain file",
    type: "docx",
  },
];

export default function FilesPage() {
  return (
    <FolderProvider data={mockData}>
      <NavPanel />
    </FolderProvider>
  );
}
