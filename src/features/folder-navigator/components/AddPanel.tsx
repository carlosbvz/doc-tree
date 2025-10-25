import { Box, Button } from "@mui/material";
import { useFolderContext } from "../FolderNavigationContext";

export function AddPanel() {
  const { selectedItem} = useFolderContext();

  const handleAddNew = () => {
    console.log(selectedItem)
  }

  return (
    <Box>
      <Button onClick={handleAddNew}>+ File</Button>
      <Button onClick={handleAddNew}>+ Folder</Button>
    </Box>
  );
}
