import { Box } from "@mui/material";
import { FileItem } from "../types";
import { useFolderContext } from "../FolderNavigationContext";

export function FileComponent({ item }: Readonly<{ item: FileItem }>) {
  const { handleOnSelectItem, selectedItem, handleFileToFolder } = useFolderContext();
  const isSeletecItem = item?.id === selectedItem?.id;

  return (
    <Box
    
      onClick={() => handleOnSelectItem(item)}
      onDoubleClick={() => handleFileToFolder(item)}
      
      sx={{ backgroundColor: isSeletecItem ? "gray" : "transparent",
        cursor: "pointer"
       }}
    >
      {item.name}
    </Box>
  );
}
