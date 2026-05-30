import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { ThemeProvider, createTheme } from '@mui/material';
import { FeedbackPage } from '../pages/FeedbackPage';

function TestWrapper({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={createTheme()}>{children}</ThemeProvider>
    </QueryClientProvider>
  );
}

describe('FeedbackPage', () => {
  it('renders feedback list after loading', async () => {
    render(<FeedbackPage />, { wrapper: TestWrapper });
    expect(screen.getByText(/Loading feedback/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText(/Feedback List/i)).toBeInTheDocument();
    });
  });

  it('shows validation errors for invalid form submission', async () => {
    render(<FeedbackPage />, { wrapper: TestWrapper });
    fireEvent.click(screen.getByRole('button', { name: /Save Feedback/i }));

    expect(await screen.findByText(/Student name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Course is required/i)).toBeInTheDocument();
  });
});
