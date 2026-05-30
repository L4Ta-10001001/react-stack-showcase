import { Box, Typography, Chip, Stack, Button, Paper } from '@mui/material';
import { Link } from 'react-router-dom';
import { useTodoStore } from '../store/useTodoStore';

const TECHS = [
  'Material UI', 'Zustand', 'TanStack Query',
  'React Router v6', 'React Hook Form', 'Zod',
  'Jest', 'RTL',
];

export function HomePage() {
  const todos = useTodoStore((s) => s.todos);
  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <Stack spacing={4}>
      <Box>
        <Typography variant="h4" gutterBottom>
          Branch 02: Zustand, MUI & TanStack Query
        </Typography>
        <Typography color="text.secondary">
          Global state with Zustand, server state with TanStack Query, and Material UI components.
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="subtitle2" gutterBottom>
          Zustand Store (live):
        </Typography>
        <Typography>
          {todos.length} todos total — <strong>{remaining} remaining</strong>
        </Typography>
      </Paper>

      <Box>
        <Typography variant="subtitle1" gutterBottom fontWeight="medium">
          Technologies
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {TECHS.map((t) => (
            <Chip key={t} label={t} color="primary" variant="outlined" />
          ))}
        </Stack>
      </Box>

      <Stack direction="row" spacing={2}>
        <Button variant="contained" component={Link} to="/todos">
          Manage Todos (Zustand)
        </Button>
        <Button variant="outlined" component={Link} to="/posts">
          Browse Posts (TanStack Query)
        </Button>
      </Stack>
    </Stack>
  );
}
