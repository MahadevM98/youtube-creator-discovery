import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SearchForm } from './SearchForm';
import { MemoryRouter } from 'react-router-dom';

describe('SearchForm Delight Features', () => {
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

  it('focuses keywords input when Cmd+K or Ctrl+K is pressed', () => {
    render(
      <MemoryRouter>
        <SearchForm {...defaultProps} />
      </MemoryRouter>
    );

    const keywordsInput = screen.getByPlaceholderText(/vlog, tech, gaming.../i);
    expect(document.activeElement).not.toBe(keywordsInput);

    // Simulate Cmd+K
    fireEvent.keyDown(document, { key: 'k', metaKey: true });
    expect(document.activeElement).toBe(keywordsInput);

    // blur
    keywordsInput.blur();
    expect(document.activeElement).not.toBe(keywordsInput);

    // Simulate Ctrl+K
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
    expect(document.activeElement).toBe(keywordsInput);
  });

  it('shows shortcut hint when keywords are empty', () => {
    render(
      <MemoryRouter>
        <SearchForm {...defaultProps} keywords="" />
      </MemoryRouter>
    );

    // Look for text that looks like a shortcut hint.
    // We expect it to be present.
    // Since we don't know the exact text yet (depends on platform mock), we look for a common pattern or aria-hidden element
    const hint = screen.queryByText(/⌘K|Ctrl\+K/);
    expect(hint).toBeInTheDocument();
  });

  it('hides shortcut hint when keywords are present', () => {
    render(
      <MemoryRouter>
        <SearchForm {...defaultProps} keywords="something" />
      </MemoryRouter>
    );

    const hint = screen.queryByText(/⌘K|Ctrl\+K/);
    expect(hint).not.toBeInTheDocument();
  });
});
