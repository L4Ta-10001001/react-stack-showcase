import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Typography,
  Stack,
  Paper,
  TextField,
  Button,
  Alert,
  Rating,
  Chip,
  IconButton,
  CircularProgress,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { createFeedback, deleteFeedback, getFeedbackList } from '../api/feedbackApi';
import { feedbackSchema, type FeedbackFormData } from '../schemas';
import type { Feedback } from '../types';

export function FeedbackPage() {
  const queryClient = useQueryClient();

  const {
    data: feedback = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['feedback'],
    queryFn: getFeedbackList,
    staleTime: 1000 * 60 * 2,
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FeedbackFormData>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      studentName: '',
      course: '',
      rating: 4,
      comment: '',
    },
  });

  const createMutation = useMutation({
    mutationFn: createFeedback,
    onMutate: async (newItem) => {
      await queryClient.cancelQueries({ queryKey: ['feedback'] });
      const previous = queryClient.getQueryData<Feedback[]>(['feedback']) ?? [];

      // optimistic UI insert
      const optimistic: Feedback = {
        id: Date.now(),
        ...newItem,
      };

      queryClient.setQueryData<Feedback[]>(['feedback'], [optimistic, ...previous]);

      return { previous };
    },
    onError: (_err, _newItem, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(['feedback'], ctx.previous);
      }
    },
    onSuccess: () => {
      reset();
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['feedback'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteFeedback,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['feedback'] });
      const previous = queryClient.getQueryData<Feedback[]>(['feedback']) ?? [];
      queryClient.setQueryData<Feedback[]>(
        ['feedback'],
        previous.filter((item) => item.id !== id)
      );
      return { previous };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(['feedback'], ctx.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['feedback'] });
    },
  });

  const onSubmit = (values: FeedbackFormData) => {
    createMutation.mutate(values);
  };

  const avgRating = useMemo(() => {
    if (feedback.length === 0) return 0;
    return feedback.reduce((sum, item) => sum + item.rating, 0) / feedback.length;
  }, [feedback]);

  return (
    <Stack spacing={4}>
      <Box>
        <Typography variant="h5" gutterBottom>
          Feedback Manager
        </Typography>
        <Typography color="text.secondary" variant="body2">
          Form: RHF + Zod · Server state: TanStack Query · UI: Material UI
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
          <Chip label={`Total: ${feedback.length}`} color="info" size="small" />
          <Chip label={`Average rating: ${avgRating.toFixed(1)}`} color="secondary" size="small" />
          {createMutation.isPending && (
            <Chip label="Saving..." color="warning" size="small" />
          )}
        </Stack>
      </Paper>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="subtitle1" gutterBottom>
          Add Feedback
        </Typography>

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2}>
            <TextField
              label="Student Name"
              {...register('studentName')}
              error={!!errors.studentName}
              helperText={errors.studentName?.message}
            />
            <TextField
              label="Course"
              {...register('course')}
              error={!!errors.course}
              helperText={errors.course?.message}
            />

            <Box>
              <Typography variant="body2" sx={{ mb: 0.5 }}>
                Rating
              </Typography>
              <Rating
                value={watch('rating')}
                onChange={(_, value) => setValue('rating', value ?? 1)}
              />
              {errors.rating && (
                <Typography variant="caption" color="error">
                  {errors.rating.message}
                </Typography>
              )}
            </Box>

            <TextField
              label="Comment"
              multiline
              minRows={3}
              {...register('comment')}
              error={!!errors.comment}
              helperText={errors.comment?.message}
            />

            <Button type="submit" variant="contained" disabled={createMutation.isPending}>
              {createMutation.isPending ? 'Saving...' : 'Save Feedback'}
            </Button>
          </Stack>
        </Box>
      </Paper>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="subtitle1" gutterBottom>
          Feedback List
        </Typography>

        {isLoading && (
          <Stack direction="row" spacing={1} alignItems="center">
            <CircularProgress size={18} />
            <Typography variant="body2" color="text.secondary">
              Loading feedback...
            </Typography>
          </Stack>
        )}

        {isError && (
          <Alert severity="error">
            {error instanceof Error ? error.message : 'Could not load feedback'}
          </Alert>
        )}

        {!isLoading && !isError && feedback.length === 0 && (
          <Typography color="text.secondary" variant="body2">
            No feedback yet.
          </Typography>
        )}

        <Stack spacing={1.5}>
          {feedback.map((item) => (
            <Paper key={item.id} variant="outlined" sx={{ p: 1.5 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="start" spacing={1}>
                <Box>
                  <Typography fontWeight={600}>
                    {item.studentName} · {item.course}
                  </Typography>
                  <Rating value={item.rating} readOnly size="small" />
                  <Typography variant="body2" color="text.secondary">
                    {item.comment}
                  </Typography>
                </Box>
                <IconButton
                  aria-label="delete"
                  color="error"
                  size="small"
                  onClick={() => deleteMutation.mutate(item.id)}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Stack>
            </Paper>
          ))}
        </Stack>
      </Paper>
    </Stack>
  );
}
