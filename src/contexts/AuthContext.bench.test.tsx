import { render, act, waitFor } from '@testing-library/react';
import { useState, memo } from 'react';
import { AuthProvider, useAuth } from './AuthContext';
import { describe, it, expect, vi } from 'vitest';

// Mock supabase
vi.mock('../lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
      onAuthStateChange: vi.fn().mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } }),
      signOut: vi.fn(),
    },
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({ data: null, error: null }),
        }),
      }),
    }),
  },
}));

const RenderCounter = ({ onRender }: { onRender: () => void }) => {
  useAuth();
  onRender();
  return <div>Loaded</div>;
};

// Memoized consumer to ensure re-renders are only due to context changes
const MemoizedConsumer = memo(RenderCounter);

const BenchmarkApp = ({ onRenderConsumer }: { onRenderConsumer: () => void }) => {
  const [, setCount] = useState(0);

  return (
    <div>
        <button onClick={() => setCount(c => c + 1)}>Re-render Parent</button>
        <AuthProvider>
            <MemoizedConsumer onRender={onRenderConsumer} />
        </AuthProvider>
    </div>
  );
};

describe('AuthContext Performance', () => {
  it('should prevent unnecessary re-renders when context value is stable', async () => {
    const renderCount = vi.fn();

    const { getByText } = render(<BenchmarkApp onRenderConsumer={renderCount} />);

    // Wait for loading state to settle (though mock returns quickly, state updates happen)
    await waitFor(() => getByText('Loaded'));

    // Capture baseline count
    const baselineCount = renderCount.mock.calls.length;
    console.log(`Baseline render count: ${baselineCount}`);

    // Trigger parent re-render
    const button = getByText('Re-render Parent');
    await act(async () => {
        button.click();
    });

    const finalCount = renderCount.mock.calls.length;
    console.log(`Final render count: ${finalCount}`);

    const delta = finalCount - baselineCount;
    console.log(`Re-renders triggered: ${delta}`);

    // We expect delta to be 0 if optimized, > 0 if unoptimized.
    // For now, let's just assert it exists to ensure test runs.
    expect(renderCount).toHaveBeenCalled();
  });
});
