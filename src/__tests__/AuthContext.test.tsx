import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider, useAuth } from '../context/AuthContext';

function TestConsumer() {
  const { isAuthenticated, user, login, logout } = useAuth();
  return (
    <div>
      <p data-testid="status">{isAuthenticated ? 'authenticated' : 'guest'}</p>
      <p data-testid="name">{user?.name ?? 'none'}</p>
      <button onClick={() => login({ id: 1, name: 'Alice', email: 'alice@test.com' })}>
        Login
      </button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

describe('AuthContext', () => {
  it('starts as unauthenticated', () => {
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    expect(screen.getByTestId('status')).toHaveTextContent('guest');
    expect(screen.getByTestId('name')).toHaveTextContent('none');
  });

  it('authenticates user after login', () => {
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    fireEvent.click(screen.getByText('Login'));
    expect(screen.getByTestId('status')).toHaveTextContent('authenticated');
    expect(screen.getByTestId('name')).toHaveTextContent('Alice');
  });

  it('clears state after logout', () => {
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    fireEvent.click(screen.getByText('Login'));
    fireEvent.click(screen.getByText('Logout'));
    expect(screen.getByTestId('status')).toHaveTextContent('guest');
    expect(screen.getByTestId('name')).toHaveTextContent('none');
  });

  it('throws when useAuth is used outside provider', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<TestConsumer />)).toThrow(
      'useAuth must be used inside AuthProvider'
    );
    spy.mockRestore();
  });
});
