import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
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
    render(
      <HelmetProvider>
        <LoginPage />
      </HelmetProvider>
    );
    const passwordInput = screen.getByLabelText(/^Password$/);
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('toggles password visibility when button is clicked', () => {
    render(
      <HelmetProvider>
        <LoginPage />
      </HelmetProvider>
    );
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

  it('enforces input length limits for security', () => {
    render(
      <HelmetProvider>
        <LoginPage />
      </HelmetProvider>
    );

    // Switch to sign up to see full name input
    const switchButton = screen.getByRole('button', { name: /Create one/i });
    fireEvent.click(switchButton);

    const fullNameInput = screen.getByLabelText(/Full name/i);
    const emailInput = screen.getByLabelText(/^Email$/i);
    const passwordInput = screen.getByLabelText(/^Password$/i);

    expect(fullNameInput).toHaveAttribute('maxlength', '100');
    expect(emailInput).toHaveAttribute('maxlength', '254');
    expect(passwordInput).toHaveAttribute('maxlength', '128');
  });
});
