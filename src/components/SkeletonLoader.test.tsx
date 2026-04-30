import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SkeletonLoader } from './SkeletonLoader';

describe('SkeletonLoader', () => {
    it('has accessible status role and label', () => {
        render(<SkeletonLoader />);
        const loader = screen.getByRole('status');
        expect(loader).toBeInTheDocument();
        expect(loader).toHaveAttribute('aria-label', 'Loading content');
    });
});
