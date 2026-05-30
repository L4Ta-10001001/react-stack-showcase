import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box, Heading, Text, VStack, FormControl, FormLabel,
  FormErrorMessage, Input, Button, Alert, AlertIcon,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { loginSchema, type LoginFormData } from '../schemas';
import { useAuth } from '../context/AuthContext';

// Demonstrates: React Hook Form + Zod + Context API write
export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    await new Promise((r) => setTimeout(r, 500)); // simulate network
    login({ id: 1, name: 'Student User', email: data.email });
    navigate('/');
  };

  return (
    <Box maxW="400px" mx="auto">
      <VStack spacing={6} align="start">
        <Box>
          <Heading size="lg" mb={1}>Login</Heading>
          <Text color="gray.500" fontSize="sm">
            React Hook Form + Zod validation + Context API
          </Text>
        </Box>

        <Alert status="info" borderRadius="md">
          <AlertIcon />
          Any email + password (6+ chars) works.
        </Alert>

        <Box as="form" onSubmit={handleSubmit(onSubmit)} w="full">
          <VStack spacing={4}>
            <FormControl isInvalid={!!errors.email}>
              <FormLabel>Email</FormLabel>
              <Input type="email" placeholder="student@uni.edu" {...register('email')} />
              <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.password}>
              <FormLabel>Password</FormLabel>
              <Input type="password" placeholder="Min. 6 characters" {...register('password')} />
              <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
            </FormControl>

            <Button
              type="submit"
              colorScheme="teal"
              w="full"
              isLoading={isSubmitting}
              loadingText="Logging in..."
            >
              Login
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Box>
  );
}
