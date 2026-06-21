import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
    it('renders with default props', () => {
        render(<EmptyState />);
        expect(screen.getByText('No results found')).toBeInTheDocument();
        expect(screen.getByText('Try adjusting your filters or search terms.')).toBeInTheDocument();
    });

    it('renders with custom title and description', () => {
        render(<EmptyState title="Custom Title" description="Custom Description" />);
        expect(screen.getByText('Custom Title')).toBeInTheDocument();
        expect(screen.getByText('Custom Description')).toBeInTheDocument();
    });

    it('renders accessible reset button when onReset is provided', () => {
        const handleReset = vi.fn();
        render(<EmptyState onReset={handleReset} />);

        const button = screen.getByRole('button', { name: /clear all filters/i });
        expect(button).toBeInTheDocument();
        expect(button).toHaveAttribute('type', 'button');

        fireEvent.click(button);
        expect(handleReset).toHaveBeenCalledTimes(1);
    });
});
