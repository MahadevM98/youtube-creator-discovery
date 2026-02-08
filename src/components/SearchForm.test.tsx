import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SearchForm } from './SearchForm';
import { MemoryRouter } from 'react-router-dom';

describe('SearchForm', () => {
  const defaultProps = {
    keywords: '',
    setKeywords: vi.fn(),
    selectedCountries: [],
    setSelectedCountries: vi.fn(),
    language: '',
    setLanguage: vi.fn(),
    category: '',
    setCategory: vi.fn(),
    sortBy: 'relevance',
    setSortBy: vi.fn(),
    maxResults: 50,
    setMaxResults: vi.fn(),
    minSubs: '' as number | '',
    setMinSubs: vi.fn(),
    maxSubs: '' as number | '',
    setMaxSubs: vi.fn(),
    advancedSearch: false,
    setAdvancedSearch: vi.fn(),
    searchMode: 'specific' as const,
    setSearchMode: vi.fn(),
    hideSaved: false,
    setHideSaved: vi.fn(),
    loading: false,
    apiKeyMissing: false,
    onSearch: vi.fn(),
    onReset: vi.fn(),
  };

  it('enforces input length limit on keywords for security', () => {
    render(
      <MemoryRouter>
        <SearchForm {...defaultProps} />
      </MemoryRouter>
    );

    const keywordsInput = screen.getByPlaceholderText(/vlog, tech, gaming.../i);
    expect(keywordsInput).toHaveAttribute('maxLength', '100');
  });

  it('has accessible match mode toggles', () => {
    render(
      <MemoryRouter>
        <SearchForm {...defaultProps} searchMode="specific" />
      </MemoryRouter>
    );

    // Verify the group has the correct label
    const group = screen.getByRole('group', { name: /match mode/i });
    expect(group).toBeInTheDocument();

    // Verify buttons and their states
    const specificButton = screen.getByRole('button', { name: /specific/i });
    const broadButton = screen.getByRole('button', { name: /broad/i });

    expect(specificButton).toHaveAttribute('aria-pressed', 'true');
    expect(broadButton).toHaveAttribute('aria-pressed', 'false');
  });
});
