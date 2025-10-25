"use client";
import { Box, Button } from "@mui/material";
import { useReducer } from "react";
import { ItemsTree } from "./Tree";
import { useFolderContext } from "../FolderNavigationContext";
import {AddPanel} from './AddPanel'

export function NavPanel() {
  const [isOpen, toggleIsOpen] = useReducer((state) => {
    return !state;
  }, true);
  const {data} = useFolderContext()

  return (
    <Box
      sx={{
        padding: 4,
        paddingRight: 0,
        maxWidth: isOpen ? "300px" : "60px",
        borderRight: "1px solid gray",
        height: "100vh",
      }}
    >
      {/* Toggle Secion */}
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button onClick={toggleIsOpen}>{isOpen ? "<" : ">"}</Button>
      </Box>

      <Box sx={{
          display: isOpen ? "block" : "none",
        }}>

      {/* Add Section */}
      <AddPanel />

      {/* Content Section */}
      <Box
        
      >
        <ItemsTree data={data} />
      </Box>

      {/* Footer Section */}

      </Box>
    </Box>
  );
}
