import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material';
import { TodosPage } from '../pages/TodosPage';
import { useTodoStore } from '../store/useTodoStore';

const theme = createTheme();

function Wrapper({ children }: { children: React.ReactNode }) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return (
    <QueryClientProvider client={qc}>
      <ThemeProvider theme={theme}>
        <MemoryRouter initialEntries={['/todos']}>
          <Routes>
            <Route path="/todos" element={children} />
          </Routes>
        </MemoryRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

beforeEach(() => {
  useTodoStore.setState({
    todos: [{ id: 1, text: 'Sample todo', completed: false }],
    filter: 'all',
  });
});

describe('TodosPage', () => {
  it('renders existing todos', () => {
    render(<TodosPage />, { wrapper: Wrapper });
    expect(screen.getByText('Sample todo')).toBeInTheDocument();
  });

  it('shows validation error for short todo text', async () => {
    render(<TodosPage />, { wrapper: Wrapper });
    const input = screen.getByLabelText(/new todo/i);
    fireEvent.change(input, { target: { value: 'AB' } });
    fireEvent.click(screen.getByRole('button', { name: /add/i }));
    expect(await screen.findByText(/3 characters/i)).toBeInTheDocument();
  });

  it('adds a todo when form is submitted with valid text', async () => {
    render(<TodosPage />, { wrapper: Wrapper });
    const input = screen.getByLabelText(/new todo/i);
    fireEvent.change(input, { target: { value: 'Study Zustand' } });
    fireEvent.click(screen.getByRole('button', { name: /add/i }));
    expect(await screen.findByText('Study Zustand')).toBeInTheDocument();
  });
});
