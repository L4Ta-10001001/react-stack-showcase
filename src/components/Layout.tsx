import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Button,
  Box,
} from '@mui/material';

export function Layout() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
      <AppBar position="static">
        <Toolbar sx={{ gap: 1 }}>
          <Typography variant="h6" sx={{ mr: 2 }}>
            React Dojo 05
          </Typography>
          <Button
            color="inherit"
            component={Link}
            to="/"
            variant={isActive('/') ? 'outlined' : 'text'}
          >
            Home
          </Button>
          <Button
            color="inherit"
            component={Link}
            to="/feedback"
            variant={isActive('/feedback') ? 'outlined' : 'text'}
          >
            Feedback
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}
