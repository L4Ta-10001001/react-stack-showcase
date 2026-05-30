import { Link, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, Box, Chip,
} from '@mui/material';
import { useTodoStore } from '../store/useTodoStore';

export function Navbar() {
  const location = useLocation();
  const todos = useTodoStore((s) => s.todos);
  const remaining = todos.filter((t) => !t.completed).length;

  const isActive = (path: string) => location.pathname === path;

  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 1 }}>
        <Typography variant="h6" sx={{ mr: 2 }}>
          React Dojo 02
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
          to="/todos"
          variant={isActive('/todos') ? 'outlined' : 'text'}
        >
          Todos
          {remaining > 0 && (
            <Chip
              label={remaining}
              size="small"
              color="warning"
              sx={{ ml: 1, height: 18, fontSize: 11 }}
            />
          )}
        </Button>
        <Button
          color="inherit"
          component={Link}
          to="/posts"
          variant={isActive('/posts') ? 'outlined' : 'text'}
        >
          Posts
        </Button>
      </Toolbar>
    </AppBar>
  );
}
