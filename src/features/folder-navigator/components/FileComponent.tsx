import { Box, Typography } from "@mui/material";
import { FileItem } from "../types";
import { useFolderContext } from "../FolderNavigationContext";
import { InsertDriveFile, PictureAsPdf, Description } from "@mui/icons-material";

export function FileComponent({ item }: Readonly<{ item: FileItem }>) {
  const { handleOnSelectItem, selectedItem, handleFileToFolder } = useFolderContext();
  const isSelectedItem = item?.id === selectedItem?.id;

  const getFileIcon = () => {
    switch (item.type) {
      case 'pdf':
        return <PictureAsPdf sx={{ fontSize: 16, color: '#d32f2f' }} />;
      case 'docx':
        return <Description sx={{ fontSize: 16, color: '#1976d2' }} />;
      default:
        return <InsertDriveFile sx={{ fontSize: 16, color: '#666' }} />;
    }
  };

  return (
    <Box
      data-testid={`file-${item.id}`}
      onClick={() => handleOnSelectItem(item)}
      onDoubleClick={() => handleFileToFolder(item)}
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
      {getFileIcon()}
      <Typography 
        variant="body2" 
        sx={{ 
          fontSize: "0.875rem",
          color: isSelectedItem ? "#1976d2" : "inherit"
        }}
      >
        {item.name}
      </Typography>
    </Box>
  );
}
