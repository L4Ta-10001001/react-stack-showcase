import { Box, Heading, Text, VStack, HStack, Badge, Button } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function HomePage() {
  const { isAuthenticated, user } = useAuth();

  return (
    <VStack spacing={8} align="start">
      <Box>
        <Heading size="xl" mb={2}>Branch 01: Hooks, Context & Chakra UI</Heading>
        <Text color="gray.600" fontSize="lg">
          Core React fundamentals: hooks, Context API, routing, and form validation.
        </Text>
      </Box>

      {isAuthenticated && (
        <Box bg="green.50" border="1px" borderColor="green.200" borderRadius="md" p={4} w="full">
          <Text color="green.700">
            Logged in as <strong>{user?.name}</strong> via Context API.
          </Text>
        </Box>
      )}

      <Box>
        <Heading size="md" mb={3}>Technologies</Heading>
        <HStack spacing={2} flexWrap="wrap">
          {['Chakra UI', 'Context API', 'React Router v6', 'React Hook Form', 'Zod',
            'useState', 'useEffect', 'useRef', 'Jest', 'RTL'].map((tech) => (
            <Badge key={tech} colorScheme="teal" variant="solid" px={3} py={1}>
              {tech}
            </Badge>
          ))}
        </HStack>
      </Box>

      <HStack spacing={3} flexWrap="wrap">
        <Link to="/posts">
          <Button colorScheme="teal">Posts — useEffect</Button>
        </Link>
        <Link to="/hooks-demo">
          <Button colorScheme="purple" variant="outline">Hooks Demo — useRef</Button>
        </Link>
        {!isAuthenticated && (
          <Link to="/login">
            <Button colorScheme="blue" variant="outline">Login — Context + Form</Button>
          </Link>
        )}
      </HStack>
    </VStack>
  );
}
