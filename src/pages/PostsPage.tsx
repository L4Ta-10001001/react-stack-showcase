import { useQuery } from '@tanstack/react-query';
import {
  Box, Typography, Stack, Card, CardContent,
  Skeleton, Alert, Chip,
} from '@mui/material';
import { fetchPosts } from '../api/posts';

export function PostsPage() {
  // TanStack Query: automatic caching, background refetch, loading/error states
  const { data: posts, isLoading, isError, error } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h5" gutterBottom>Posts</Typography>
        <Typography color="text.secondary" variant="body2">
          Server state managed with <strong>TanStack Query</strong> — automatic caching,
          background refetch, and loading/error states.
        </Typography>
      </Box>

      <Stack direction="row" spacing={1}>
        <Chip label="queryKey: ['posts']" size="small" variant="outlined" />
        <Chip label="staleTime: 5min" size="small" variant="outlined" />
      </Stack>

      {isError && (
        <Alert severity="error">
          {error instanceof Error ? error.message : 'Failed to load posts'}
        </Alert>
      )}

      <Stack spacing={2}>
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} variant="outlined">
                <CardContent>
                  <Skeleton width="60%" />
                  <Skeleton />
                  <Skeleton width="80%" />
                </CardContent>
              </Card>
            ))
          : posts?.map((post) => (
              <Card key={post.id} variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom sx={{ textTransform: 'capitalize' }}>
                    {post.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {post.body}
                  </Typography>
                </CardContent>
              </Card>
            ))}
      </Stack>
    </Stack>
  );
}
