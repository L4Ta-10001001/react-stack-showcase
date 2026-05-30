import { Link, useLocation } from 'react-router-dom';
import { Box, HStack, Button, Text, Spacer } from '@chakra-ui/react';
import { useAuth } from '../context/AuthContext';

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();

  const navLink = (to: string, label: string) => (
    <Link to={to}>
      <Button
        size="sm"
        variant={location.pathname === to ? 'solid' : 'ghost'}
        colorScheme="whiteAlpha"
      >
        {label}
      </Button>
    </Link>
  );

  return (
    <Box bg="teal.500" px={6} py={3} color="white">
      <HStack>
        <Text fontWeight="bold" fontSize="lg">React Dojo 01</Text>
        <Spacer />
        <HStack spacing={2}>
          {navLink('/', 'Home')}
          {navLink('/posts', 'Posts')}
          {navLink('/hooks-demo', 'Hooks')}
          {isAuthenticated ? (
            <>
              <Text fontSize="sm">Hi, {user?.name}</Text>
              <Button size="sm" colorScheme="red" variant="solid" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            navLink('/login', 'Login')
          )}
        </HStack>
      </HStack>
    </Box>
  );
}
