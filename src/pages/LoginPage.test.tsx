import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import LoginPage from './LoginPage';

vi.mock('react-router-dom', () => ({
  useNavigate: () => vi.fn(),
}));

vi.mock('../lib/supabase', () => ({
  supabase: {
    auth: {
      signInWithPassword: vi.fn(),
      signUp: vi.fn(),
    },
  },
}));

describe('LoginPage', () => {
  it('renders password input as password type initially', () => {
    render(<LoginPage />);
    const passwordInput = screen.getByLabelText(/^Password$/);
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('toggles password visibility when button is clicked', () => {
    render(<LoginPage />);
    const passwordInput = screen.getByLabelText(/^Password$/);

    // This part is expected to fail before implementation
    const toggleButton = screen.getByRole('button', { name: /show password|hide password/i });

    // Initial click to show
    fireEvent.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'text');

    // Click again to hide
    fireEvent.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'password');
  });
});
