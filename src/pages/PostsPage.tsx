import {
  Box, Heading, Text, VStack, Spinner, Alert, AlertIcon,
  Card, CardBody,
} from '@chakra-ui/react';
import { usePosts } from '../hooks/usePosts';

// Demonstrates useEffect + useState for async data fetching
export function PostsPage() {
  const { posts, isLoading, error } = usePosts();

  return (
    <VStack spacing={6} align="start">
      <Box>
        <Heading size="lg" mb={1}>Posts</Heading>
        <Text color="gray.500" fontSize="sm">
          Fetched with <strong>useEffect</strong> + <strong>useState</strong> from JSONPlaceholder
        </Text>
      </Box>

      {isLoading && (
        <Box textAlign="center" w="full" py={10}>
          <Spinner size="xl" color="teal.500" />
          <Text mt={2} color="gray.500">Loading...</Text>
        </Box>
      )}

      {error && (
        <Alert status="error">
          <AlertIcon />
          {error}
        </Alert>
      )}

      {!isLoading && !error && (
        <VStack spacing={4} w="full">
          {posts.map((post) => (
            <Card key={post.id} w="full" variant="outline">
              <CardBody>
                <Heading size="sm" mb={2} textTransform="capitalize">
                  {post.title}
                </Heading>
                <Text color="gray.600" fontSize="sm">{post.body}</Text>
              </CardBody>
            </Card>
          ))}
        </VStack>
      )}
    </VStack>
  );
}
