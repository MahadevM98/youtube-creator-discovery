import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import SettingsPage from './SettingsPage';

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
          single: () => Promise.resolve({ data: { key_value: 'AIzaSyTestKey12345678901234567890123456' } }),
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
    const apiKeyInput = await screen.findByPlaceholderText('AIzaVy...');

    expect(fullNameInput).toHaveAttribute('maxLength', '100');
    expect(apiKeyInput).toHaveAttribute('maxLength', '64');
  });
});
