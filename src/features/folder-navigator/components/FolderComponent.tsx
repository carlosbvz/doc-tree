import { Box,Button } from "@mui/material";
import { FolderItem } from "../types";
import { ItemsTree } from "./Tree";
import { useReducer } from "react";
import { useFolderContext } from "../FolderNavigationContext";

export function FolderComponent({ item }: Readonly<{ item: FolderItem }>) {
  const { handleOnSelectItem} = useFolderContext();
  const [isOpen, toggleIsOpen] = useReducer((state) => {
    return !state;
  }, true);

  const handleOnClickFolderItem = () => {
    toggleIsOpen()
    handleOnSelectItem(item)
  }

  return (
    <Box>
      <Button onClick={handleOnClickFolderItem}>{item.name}</Button>
      <Box pl={1} sx={{
        height: isOpen ? '' : 0,
        display: isOpen ? 'block' : 'none'
      }}>
        <ItemsTree data={item.data} />
      </Box>
    </Box>
  );
}
