import { render, screen, fireEvent } from '@testing-library/react';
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

  it('has accessible min/max subscriber inputs', () => {
    render(
      <MemoryRouter>
        <SearchForm {...defaultProps} />
      </MemoryRouter>
    );

    const minSubsInput = screen.getByLabelText(/min subs/i);
    const maxSubsInput = screen.getByLabelText(/max subs/i);

    expect(minSubsInput).toHaveAttribute('min', '0');
    expect(maxSubsInput).toHaveAttribute('min', '0');
    expect(minSubsInput).toHaveAttribute('placeholder', '0');
    expect(maxSubsInput).toHaveAttribute('placeholder', '100000');
  });

  it('has accessible hide saved info button', () => {
    render(
      <MemoryRouter>
        <SearchForm {...defaultProps} />
      </MemoryRouter>
    );

    const infoButton = screen.getByRole('button', { name: /information about hiding saved channels/i });
    expect(infoButton).toBeInTheDocument();
  });

  it('shows clear button when keywords are present and clears them on click', () => {
    const setKeywords = vi.fn();
    render(
      <MemoryRouter>
        <SearchForm {...defaultProps} keywords="test" setKeywords={setKeywords} />
      </MemoryRouter>
    );

    const clearButton = screen.getByRole('button', { name: /clear keywords/i });
    expect(clearButton).toBeInTheDocument();

    fireEvent.click(clearButton);
    expect(setKeywords).toHaveBeenCalledWith('');
  });

  it('shows clear button for Min Subs input when value is present', () => {
    const setMinSubs = vi.fn();
    render(
      <MemoryRouter>
        <SearchForm {...defaultProps} minSubs={100} setMinSubs={setMinSubs} />
      </MemoryRouter>
    );

    const input = screen.getByRole('spinbutton', { name: 'Min Subs' });
    expect(input).toHaveValue(100);

    const clearButton = screen.getByLabelText('Clear min subs');
    expect(clearButton).toBeInTheDocument();

    fireEvent.click(clearButton);
    expect(setMinSubs).toHaveBeenCalledWith('');
  });

  it('shows clear button for Max Subs input when value is present', () => {
    const setMaxSubs = vi.fn();
    render(
      <MemoryRouter>
        <SearchForm {...defaultProps} maxSubs={5000} setMaxSubs={setMaxSubs} />
      </MemoryRouter>
    );

    const input = screen.getByRole('spinbutton', { name: 'Max Subs' });
    expect(input).toHaveValue(5000);

    const clearButton = screen.getByLabelText('Clear max subs');
    expect(clearButton).toBeInTheDocument();

    fireEvent.click(clearButton);
    expect(setMaxSubs).toHaveBeenCalledWith('');
  });

  it('does not show clear button for Min/Max Subs when empty', () => {
    render(
      <MemoryRouter>
        <SearchForm {...defaultProps} minSubs="" maxSubs="" />
      </MemoryRouter>
    );

    expect(screen.queryByLabelText('Clear min subs')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Clear max subs')).not.toBeInTheDocument();
  });
});
