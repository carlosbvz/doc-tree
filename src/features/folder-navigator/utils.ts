import { FolderData, DataType, FileItem, FolderItem } from "./types";

export function getItemType(item: FolderData): DataType | undefined {
  if ((item as FileItem)?.type) return "file";
  if ((item as FolderItem)?.data) return "folder";
}

/**
 * Generate a unique ID using crypto.randomUUID()
 */
export function generateId(): string {
  return crypto.randomUUID();
}

/**
 * Recursively find an item by ID in the tree structure
 */
export function findItemById(items: FolderData[], targetId: string): FolderData | null {
  for (const item of items) {
    if (item.id === targetId) {
      return item;
    }
    if ('data' in item) {
      const found = findItemById(item.data, targetId);
      if (found) return found;
    }
  }
  return null;
}

/**
 * Immutably add an item to a specific parent in the tree
 */
export function addItemToTree(items: FolderData[], parentId: string | null, newItem: FolderData): FolderData[] {
  if (parentId === null) {
    // Add to root level
    return [...items, newItem];
  }

  return items.map(item => {
    if (item.id === parentId && 'data' in item) {
      // Found the parent folder, add the new item
      return { ...item, data: [...item.data, newItem] };
    }
    if ('data' in item) {
      // Recursively search in nested folders
      return { ...item, data: addItemToTree(item.data, parentId, newItem) };
    }
    return item;
  });
}

/**
 * Recursively update an item in the tree while maintaining immutability
 */
export function updateItemInTree(items: FolderData[], targetId: string, updateFn: (item: FolderData) => FolderData): FolderData[] {
  return items.map(item => {
    if (item.id === targetId) {
      return updateFn(item);
    }
    if ('data' in item) {
      return { ...item, data: updateItemInTree(item.data, targetId, updateFn) };
    }
    return item;
  });
}

/**
 * Check if a name already exists in the same folder
 */
export function isDuplicateName(items: FolderData[], name: string, excludeId?: string): boolean {
  return items.some(item => item.name === name && item.id !== excludeId);
}

/**
 * Validate file/folder name with specific error messages
 */
export function validateFileName(name: string): { valid: boolean; error?: string } {
  const trimmedName = name.trim();
  
  if (!trimmedName) {
    return { valid: false, error: 'Name cannot be empty' };
  }
  
  if (trimmedName.length > 50) {
    return { valid: false, error: 'Name too long (max 50 characters)' };
  }
  
  if (!/^[a-zA-Z0-9\s\-_.]+$/.test(trimmedName)) {
    return { valid: false, error: 'Name contains invalid characters. Only letters, numbers, spaces, hyphens, underscores, and dots are allowed' };
  }
  
  if (trimmedName.startsWith('.') || trimmedName.endsWith('.')) {
    return { valid: false, error: 'Name cannot start or end with a dot' };
  }
  
  return { valid: true };
}

/**
 * Find an item by name and return both the item and its full path
 */
export function findItemByNameWithPath(items: FolderData[], name: string): { item: FolderData; path: string[] } | null {
  for (const item of items) {
    if (item.name === name) {
      return { item, path: [item.name] };
    }
    
    if ('data' in item) {
      const result = findItemByNameWithPath(item.data, name);
      if (result) {
        return { 
          item: result.item, 
          path: [item.name, ...result.path] 
        };
      }
    }
  }
  return null;
}