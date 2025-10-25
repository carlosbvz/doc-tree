import { Box, Typography } from "@mui/material";
import { FolderItem } from "../types";
import { ItemsTree } from "./Tree";
import { useReducer } from "react";
import { useFolderContext } from "../FolderNavigationContext";
import { Folder, ExpandMore, ChevronRight } from "@mui/icons-material";

export function FolderComponent({ item }: Readonly<{ item: FolderItem }>) {
  const { handleOnSelectItem, selectedItem } = useFolderContext();
  const [isOpen, toggleIsOpen] = useReducer((state) => {
    return !state;
  }, true);

  const isSelectedItem = item?.id === selectedItem?.id;

  const handleOnClickFolderItem = () => {
    toggleIsOpen();
    handleOnSelectItem(item);
  };

  return (
    <Box>
      <Box
        data-testid={`folder-${item.id}`}
        onClick={handleOnClickFolderItem}
        sx={{
          backgroundColor: isSelectedItem ? "#e3f2fd" : "transparent",
          cursor: "pointer",
          padding: "4px 8px",
          borderRadius: 1,
          display: "flex",
          alignItems: "center",
          gap: 1,
          "&:hover": {
            backgroundColor: isSelectedItem ? "#e3f2fd" : "#f5f5f5"
          },
          transition: "background-color 0.2s ease"
        }}
      >
        {isOpen ? (
          <ExpandMore sx={{ fontSize: 16, color: "#666" }} />
        ) : (
          <ChevronRight sx={{ fontSize: 16, color: "#666" }} />
        )}
        <Folder sx={{ fontSize: 16, color: "#ff9800" }} />
        <Typography 
          variant="body2" 
          sx={{ 
            fontSize: "0.875rem",
            color: isSelectedItem ? "#1976d2" : "inherit",
            fontWeight: isSelectedItem ? 500 : 400
          }}
        >
          {item.name}
        </Typography>
      </Box>
      
      <Box 
        sx={{
          paddingLeft: 2,
          height: isOpen ? 'auto' : 0,
          overflow: isOpen ? 'visible' : 'hidden',
          transition: 'height 0.2s ease'
        }}
      >
        {isOpen && <ItemsTree data={item.data} />}
      </Box>
    </Box>
  );
}
