import { Box, IconButton, Tooltip } from "@mui/material";
import { useState } from "react";
import { useFolderContext } from "../FolderNavigationContext";
import { Add, CreateNewFolder } from "@mui/icons-material";

export function AddPanel() {
  const { selectedItem, handleAddFile, handleAddFolder } = useFolderContext();
  
  const [isAddingFile, setIsAddingFile] = useState(false);
  const [isAddingFolder, setIsAddingFolder] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleAddNewFile = () => {
    if (!inputValue.trim()) {
      alert('File name cannot be empty');
      return;
    }

    const parentId = selectedItem && 'data' in selectedItem ? selectedItem.id : null;
    handleAddFile(parentId, inputValue.trim(), 'docx');
    
    // Reset state
    setInputValue("");
    setIsAddingFile(false);
  };

  const handleAddNewFolder = () => {
    if (!inputValue.trim()) {
      alert('Folder name cannot be empty');
      return;
    }

    const parentId = selectedItem && 'data' in selectedItem ? selectedItem.id : null;
    handleAddFolder(parentId, inputValue.trim());
    
    // Reset state
    setInputValue("");
    setIsAddingFolder(false);
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      if (isAddingFile) {
        handleAddNewFile();
      } else if (isAddingFolder) {
        handleAddNewFolder();
      }
    } else if (event.key === 'Escape') {
      setInputValue("");
      setIsAddingFile(false);
      setIsAddingFolder(false);
    }
  };

  const handleCancel = () => {
    setInputValue("");
    setIsAddingFile(false);
    setIsAddingFolder(false);
  };

  return (
    <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
      {/* Add File Button */}
      <Tooltip title="New File">
        <IconButton
          data-testid="add-file-button"
          size="small"
          onClick={() => {
            setIsAddingFile(true);
            setIsAddingFolder(false);
            setInputValue("");
          }}
          sx={{ 
            color: '#666',
            '&:hover': { color: '#1976d2' }
          }}
        >
          <Add sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>

      {/* Add Folder Button */}
      <Tooltip title="New Folder">
        <IconButton
          data-testid="add-folder-button"
          size="small"
          onClick={() => {
            setIsAddingFolder(true);
            setIsAddingFile(false);
            setInputValue("");
          }}
          sx={{ 
            color: '#666',
            '&:hover': { color: '#1976d2' }
          }}
        >
          <CreateNewFolder sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>

      {/* Inline Input Field */}
      {(isAddingFile || isAddingFolder) && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 1 }}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleCancel}
            autoFocus
            placeholder={isAddingFile ? "File name" : "Folder name"}
            style={{
              border: '1px solid #ccc',
              borderRadius: '4px',
              padding: '4px 8px',
              fontSize: '14px',
              outline: 'none',
              width: '120px'
            }}
          />
        </Box>
      )}
    </Box>
  );
}
