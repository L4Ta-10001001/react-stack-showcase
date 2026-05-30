import { Box, Typography, Stack, Chip, Button, Paper } from '@mui/material';
import { Link } from 'react-router-dom';

const techs = [
  'Material UI',
  'React Router v6',
  'TanStack Query',
  'React Hook Form',
  'Zod',
  'Jest',
  'RTL',
];

export function HomePage() {
  return (
    <Stack spacing={4}>
      <Box>
        <Typography variant="h4" gutterBottom>
          Branch 05: TanStack Query + Forms + MUI
        </Typography>
        <Typography color="text.secondary">
          Student feedback manager demonstrating TanStack Query mutations,
          optimistic updates, and validated forms.
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="subtitle2" gutterBottom>
          Focus of this branch
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Learn to combine RHF+Zod forms with TanStack Query's query cache,
          mutation lifecycle, and optimistic UI updates.
        </Typography>
      </Paper>

      <Stack direction="row" flexWrap="wrap" gap={1}>
        {techs.map((tech) => (
          <Chip key={tech} label={tech} color="primary" variant="outlined" />
        ))}
      </Stack>

      <Button variant="contained" component={Link} to="/feedback" sx={{ width: 'fit-content' }}>
        Open Feedback Manager
      </Button>
    </Stack>
  );
}
