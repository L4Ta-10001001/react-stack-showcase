import { Outlet } from 'react-router-dom';
import { Box } from '@chakra-ui/react';
import { Navbar } from './Navbar';

export function Layout() {
  return (
    <Box minH="100vh" bg="gray.50">
      <Navbar />
      <Box as="main" maxW="container.lg" mx="auto" p={6}>
        <Outlet />
      </Box>
    </Box>
  );
}
