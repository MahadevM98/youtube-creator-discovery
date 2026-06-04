import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MultiSelect } from './MultiSelect';

describe('MultiSelect', () => {
    const defaultProps = {
        options: [
            { label: 'Option 1', value: 'opt1' },
            { label: 'Option 2', value: 'opt2' },
        ],
        value: [],
        onChange: vi.fn(),
        label: 'Test Label',
    };

    it('renders with correct accessibility attributes', () => {
        render(<MultiSelect {...defaultProps} />);

        const combobox = screen.getByRole('combobox', { name: /test label/i });
        expect(combobox).toBeInTheDocument();
        expect(combobox).toHaveAttribute('aria-expanded', 'false');
        expect(combobox).toHaveAttribute('aria-haspopup', 'listbox');
    });

    it('expands on click and keyboard enter', async () => {
        render(<MultiSelect {...defaultProps} />);
        const combobox = screen.getByRole('combobox');

        // Click to expand
        fireEvent.click(combobox);
        expect(combobox).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByRole('listbox')).toBeInTheDocument();

        // Click to collapse
        fireEvent.click(combobox);
        expect(combobox).toHaveAttribute('aria-expanded', 'false');
        await waitFor(() => {
            expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        });

        // Enter to expand
        fireEvent.keyDown(combobox, { key: 'Enter' });
        expect(combobox).toHaveAttribute('aria-expanded', 'true');
    });

    it('displays selected items with accessible remove buttons', () => {
        render(<MultiSelect {...defaultProps} value={['opt1']} />);

        const removeButton = screen.getByRole('button', { name: /remove option 1/i });
        expect(removeButton).toBeInTheDocument();
    });

    it('calls onChange when removing an item via button', () => {
        const onChange = vi.fn();
        render(<MultiSelect {...defaultProps} value={['opt1']} onChange={onChange} />);

        const removeButton = screen.getByRole('button', { name: /remove option 1/i });
        fireEvent.click(removeButton);

        expect(onChange).toHaveBeenCalledWith([]);
    });

    it('supports keyboard navigation within the dropdown', async () => {
        const onChange = vi.fn();
        render(<MultiSelect {...defaultProps} onChange={onChange} />);
        const combobox = screen.getByRole('combobox');

        // Open
        fireEvent.keyDown(combobox, { key: 'Enter' });
        const searchInput = screen.getByPlaceholderText('Search...');
        expect(searchInput).toHaveFocus();

        // Initial state: "Any / All" (index 0) is focused
        // Verify aria-activedescendant points to something
        expect(searchInput).toHaveAttribute('aria-activedescendant');

        // Arrow Down to move to Option 1 (index 1)
        fireEvent.keyDown(searchInput, { key: 'ArrowDown' });

        // Arrow Down to move to Option 2 (index 2)
        fireEvent.keyDown(searchInput, { key: 'ArrowDown' });

        // Select Option 2
        fireEvent.keyDown(searchInput, { key: 'Enter' });
        expect(onChange).toHaveBeenCalledWith(['opt2']);
    });

    it('closes on Escape key from search input', async () => {
        render(<MultiSelect {...defaultProps} />);
        const combobox = screen.getByRole('combobox');

        // Open
        fireEvent.click(combobox);
        const searchInput = screen.getByPlaceholderText('Search...');
        expect(searchInput).toHaveFocus();

        // Escape
        fireEvent.keyDown(searchInput, { key: 'Escape' });

        expect(combobox).toHaveAttribute('aria-expanded', 'false');
        await waitFor(() => {
            expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        });
        expect(combobox).toHaveFocus();
    });

    it('clears all selections when the clear button is clicked', () => {
        const onChange = vi.fn();
        render(<MultiSelect {...defaultProps} value={['opt1', 'opt2']} onChange={onChange} />);

        const clearButton = screen.getByRole('button', { name: /clear all selections/i });
        fireEvent.click(clearButton);

        expect(onChange).toHaveBeenCalledWith([]);
        // Ensure dropdown didn't toggle (which would happen if stopPropagation failed)
        const combobox = screen.getByRole('combobox');
        expect(combobox).toHaveAttribute('aria-expanded', 'false');
    });
});
