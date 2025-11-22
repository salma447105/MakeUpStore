import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Link from 'next/link';
export default function ButtonAppBar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component={Link} 
          href="/products" sx={{ flexGrow: 1 }}>
            Products
          </Typography>
          <Typography variant="h6" component={Link} 
          href="/about" sx={{ flexGrow: 1 }}>
            About
          </Typography>
          <Typography variant="h6" component={Link}  // add offer icon 
          href="/offers" sx={{ flexGrow: 1 }}> 
            Offers 
          </Typography>
          <Typography variant="h6" component={Link}  // add NEW icon 
          href="/new" sx={{ flexGrow: 1 }}> 
            New 
          </Typography>
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
