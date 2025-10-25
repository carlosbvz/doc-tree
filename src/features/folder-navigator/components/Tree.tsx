import { Box } from "@mui/material";
import { FolderData, FileItem, FolderItem } from "../types";
import {getItemType} from "../utils"
import { NoContentComponent } from "./NoContentComponent";
import { FileComponent } from "./FileComponent";
import {FolderComponent} from './FolderComponent'

export function ItemsTree({ data }: Readonly<{ data: FolderData[] }>) {

  if (!data.length) {
    return <NoContentComponent />
  }

  return (
    <Box data-testid="tree-container">
      {data?.map((item) => (
        <TreeItemFactory item={item} key={item.id} />
      ))}
    </Box>
  );
}

// Implement your factory here
export function TreeItemFactory({ item }: Readonly<{ item: FolderData }>) {
  const itemType = getItemType(item);
  if (!itemType) return null;

  switch (itemType) {
    case "file":
      return <FileComponent item={item as FileItem} />;

    case "folder":
      return <FolderComponent item={item as FolderItem} />;
    default:
      break;
  }

  return null;
}


