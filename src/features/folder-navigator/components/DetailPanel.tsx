import { Box, Typography, Divider } from "@mui/material";
import { FolderData, FileItem, FolderItem, isFile, isFolder } from "../types";

interface DetailPanelProps {
  selectedItem?: FolderData;
}

export function DetailPanel({ selectedItem }: DetailPanelProps) {
  if (!selectedItem) {
    return (
      <Box 
        data-testid="detail-panel"
        sx={{ 
          p: 2, 
          bgcolor: '#f5f5f5', 
          borderRadius: 1,
          minHeight: '100px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Select an item to view details
        </Typography>
      </Box>
    );
  }

  const isFileItem = isFile(selectedItem);
  const isFolderItem = isFolder(selectedItem);

  return (
    <Box 
      data-testid="detail-panel"
      sx={{ 
        p: 2, 
        bgcolor: '#f5f5f5', 
        borderRadius: 1,
        minHeight: '100px'
      }}
    >
      <Typography variant="h6" sx={{ mb: 1 }}>
        {selectedItem.name}
      </Typography>
      
      <Divider sx={{ mb: 2 }} />
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" color="text.secondary">
            Type:
          </Typography>
          <Typography variant="body2" fontWeight="medium">
            {isFileItem ? 'File' : 'Folder'}
          </Typography>
        </Box>
        
        {isFileItem && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="text.secondary">
              File Type:
            </Typography>
            <Typography variant="body2" fontWeight="medium">
              {(selectedItem as FileItem).type.toUpperCase()}
            </Typography>
          </Box>
        )}
        
        {isFolderItem && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="text.secondary">
              Items:
            </Typography>
            <Typography variant="body2" fontWeight="medium">
              {(selectedItem as FolderItem).data.length}
            </Typography>
          </Box>
        )}
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" color="text.secondary">
            ID:
          </Typography>
          <Typography variant="body2" fontWeight="medium" sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
            {selectedItem.id}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
