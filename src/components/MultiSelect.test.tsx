import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MultiSelect } from './MultiSelect';

describe('MultiSelect', () => {
    const options = [
        { label: 'Option 1', value: 'opt1' },
        { label: 'Option 2', value: 'opt2' },
        { label: 'Option 3', value: 'opt3' },
    ];

    it('renders selected options with accessible remove buttons', () => {
        const handleChange = vi.fn();
        render(
            <MultiSelect
                options={options}
                value={['opt1', 'opt2']}
                onChange={handleChange}
                label="Test Select"
            />
        );

        // Check for remove buttons with accessible names
        const removeButtons = screen.getAllByRole('button', { name: /Remove/i });
        expect(removeButtons).toHaveLength(2);
        expect(removeButtons[0]).toHaveAccessibleName('Remove Option 1');
        expect(removeButtons[1]).toHaveAccessibleName('Remove Option 2');
    });

    it('opens dropdown on Enter key', () => {
        const handleChange = vi.fn();
        render(
            <MultiSelect
                options={options}
                value={[]}
                onChange={handleChange}
                label="Test Select"
            />
        );

        // Note: Before the fix, the container might not be a 'combobox' or might not handle Enter
        // We look for the container. If it doesn't have role 'combobox', this will fail.
        const container = screen.getByRole('combobox');
        fireEvent.keyDown(container, { key: 'Enter', code: 'Enter' });

        // Check if dropdown opened (search input appears)
        expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument();
    });
});
