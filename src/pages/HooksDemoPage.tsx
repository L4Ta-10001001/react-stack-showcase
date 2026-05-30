import { useState } from 'react';
import {
  Box, Heading, Text, VStack, Input, Button,
  HStack, Badge, Divider, Code,
} from '@chakra-ui/react';
import { useInputFocus } from '../hooks/useInputFocus';

// Demonstrates useState vs useRef side-by-side
export function HooksDemoPage() {
  const [counter, setCounter] = useState(0);
  const { inputRef, value, setValue, focusInput, renderCount } = useInputFocus();

  return (
    <VStack spacing={8} align="start">
      <Box>
        <Heading size="lg" mb={1}>Hooks Demo</Heading>
        <Text color="gray.500" fontSize="sm">
          useState vs useRef — understanding re-renders
        </Text>
      </Box>

      <Divider />

      {/* useState */}
      <Box w="full">
        <Heading size="md" mb={1}>useState — triggers re-renders</Heading>
        <Text fontSize="sm" color="gray.500" mb={3}>
          Every counter change re-renders the component.
          Render count: <Badge colorScheme="purple">{renderCount}</Badge>
        </Text>
        <HStack>
          <Button colorScheme="blue" onClick={() => setCounter((c) => c - 1)}>−</Button>
          <Text fontSize="2xl" fontWeight="bold" minW="50px" textAlign="center">{counter}</Text>
          <Button colorScheme="blue" onClick={() => setCounter((c) => c + 1)}>+</Button>
          <Button variant="ghost" size="sm" onClick={() => setCounter(0)}>Reset</Button>
        </HStack>
      </Box>

      <Divider />

      {/* useRef */}
      <Box w="full">
        <Heading size="md" mb={1}>useRef — DOM access without re-renders</Heading>
        <Text fontSize="sm" color="gray.500" mb={3}>
          The ref itself does NOT trigger re-renders. Only the controlled{' '}
          <Code>value</Code> state does.
        </Text>
        <VStack align="start" spacing={3}>
          <HStack>
            <Input
              ref={inputRef}
              placeholder="Click the button to focus me"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              maxW="300px"
            />
            <Button colorScheme="teal" onClick={focusInput}>Focus</Button>
          </HStack>
          <Text fontSize="sm" color="gray.600">
            Value: <Code>{value || '(empty)'}</Code>
          </Text>
        </VStack>
      </Box>
    </VStack>
  );
}
