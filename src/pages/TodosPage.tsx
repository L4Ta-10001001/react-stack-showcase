import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box, Typography, TextField, Button, Stack, Paper,
  List, ListItem, ListItemText, ListItemSecondaryAction,
  IconButton, Checkbox, Chip, ToggleButtonGroup, ToggleButton,
  Divider,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTodoStore } from '../store/useTodoStore';
import { addTodoSchema, type AddTodoFormData } from '../schemas';

export function TodosPage() {
  const { addTodo, toggleTodo, removeTodo, setFilter, filter, filteredTodos, todos } =
    useTodoStore();
  const visible = filteredTodos();
  const remaining = todos.filter((t) => !t.completed).length;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddTodoFormData>({ resolver: zodResolver(addTodoSchema) });

  const onSubmit = (data: AddTodoFormData) => {
    addTodo(data.text);
    reset();
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h5" gutterBottom>
          Todo Manager
        </Typography>
        <Typography color="text.secondary" variant="body2">
          State managed with <strong>Zustand</strong> · Form validated with{' '}
          <strong>React Hook Form + Zod</strong>
        </Typography>
      </Box>

      {/* Add todo form */}
      <Paper variant="outlined" sx={{ p: 2 }}>
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <Stack direction="row" spacing={1} alignItems="flex-start">
            <TextField
              {...register('text')}
              label="New todo"
              size="small"
              fullWidth
              error={!!errors.text}
              helperText={errors.text?.message}
              placeholder="e.g. Study TanStack Query"
            />
            <Button type="submit" variant="contained" sx={{ mt: errors.text ? 0 : 0, minWidth: 80 }}>
              Add
            </Button>
          </Stack>
        </Box>
      </Paper>

      {/* Filter */}
      <Stack direction="row" alignItems="center" spacing={2}>
        <ToggleButtonGroup
          value={filter}
          exclusive
          size="small"
          onChange={(_, val) => val && setFilter(val)}
        >
          <ToggleButton value="all">All</ToggleButton>
          <ToggleButton value="active">Active</ToggleButton>
          <ToggleButton value="completed">Completed</ToggleButton>
        </ToggleButtonGroup>
        <Chip label={`${remaining} remaining`} size="small" color="info" />
      </Stack>

      {/* List */}
      <Paper variant="outlined">
        <List disablePadding>
          {visible.length === 0 && (
            <ListItem>
              <ListItemText secondary="No todos to show." />
            </ListItem>
          )}
          {visible.map((todo, i) => (
            <Box key={todo.id}>
              {i > 0 && <Divider />}
              <ListItem>
                <Checkbox
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  size="small"
                />
                <ListItemText
                  primary={todo.text}
                  sx={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
                />
                <ListItemSecondaryAction>
                  <IconButton edge="end" size="small" onClick={() => removeTodo(todo.id)}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            </Box>
          ))}
        </List>
      </Paper>
    </Stack>
  );
}
