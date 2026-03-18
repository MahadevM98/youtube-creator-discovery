import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import SettingsPage from './SettingsPage';

// Valid mock key (39 chars, starts with AIza)
const VALID_MOCK_KEY = 'AIzaSyD_EXAMPLE_KEY_1234567890123456789';

// Mock dependencies
vi.mock('../contexts/AuthContext', () => ({
  useAuth: () => ({
    user: { id: 'test-user', email: 'test@example.com' },
    profile: { full_name: 'Test User', is_active: true },
    loading: false,
  }),
}));

vi.mock('../lib/supabase', () => ({
  supabase: {
    from: () => ({
      select: () => ({
        eq: () => ({
          single: () => Promise.resolve({ data: { key_value: VALID_MOCK_KEY } }),
          maybeSingle: () => Promise.resolve({ data: { id: 'existing-key-id' } }),
        }),
      }),
      update: () => ({
        eq: () => Promise.resolve({ error: null }),
      }),
      insert: () => Promise.resolve({ error: null }),
    }),
  },
}));

describe('SettingsPage', () => {
  it('enforces input length limits on sensitive fields for security', async () => {
    render(
      <MemoryRouter>
        <HelmetProvider>
          <SettingsPage />
        </HelmetProvider>
      </MemoryRouter>
    );

    // Wait for async effects if necessary, but initial render should show inputs
    const fullNameInput = await screen.findByDisplayValue('Test User');
    // The key might be hidden (type="password") but we can find by placeholder
    const apiKeyInput = await screen.findByPlaceholderText('AIzaVy...');

    expect(fullNameInput).toHaveAttribute('maxlength', '100');
    expect(apiKeyInput).toHaveAttribute('maxlength', '64');
  });

  it('shows error for invalid API key format', async () => {
    render(
      <MemoryRouter>
        <HelmetProvider>
          <SettingsPage />
        </HelmetProvider>
      </MemoryRouter>
    );

    const apiKeyInput = await screen.findByPlaceholderText('AIzaVy...');
    const saveButton = screen.getByRole('button', { name: /Save key/i });

    // Enter invalid key
    fireEvent.change(apiKeyInput, { target: { value: 'invalid-key' } });
    fireEvent.click(saveButton);

    // Expect error message
    // Note: This test will fail until the implementation is updated in SettingsPage.tsx
    // But since we update tests first, we expect this failure if we ran it now.
    // However, the task is to update the test file.
    await waitFor(() => {
        expect(screen.getByText(/Invalid API key format\. Must start with AIza and be 39 characters\./i)).toBeInTheDocument();
    });
  });
});
