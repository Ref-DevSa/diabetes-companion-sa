import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { Toast } from '../../src/components/Toast';
import { LiveAnnouncer } from '../../src/components/LiveAnnouncer';

describe('T-C-11: Toast', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('T-C-11: shows for 3 seconds, then disappears and reports it is done', () => {
    const onDone = vi.fn();
    render(<Toast message="Language changed." onDone={onDone} />);
    expect(screen.getByTestId('toast')).toHaveTextContent('Language changed.');

    act(() => vi.advanceTimersByTime(2999));
    expect(screen.getByText('Language changed.')).toBeInTheDocument();
    expect(onDone).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByText('Language changed.')).not.toBeInTheDocument();
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('T-C-11: a success toast has a green tick', () => {
    render(<Toast message="High five! Reading saved." variant="success" />);
    const tick = screen.getByTestId('toast').querySelector('svg.lucide-circle-check');
    expect(tick).not.toBeNull();
    expect(tick).toHaveClass('text-success');
  });

  it('T-C-11: a neutral toast has no tick; white text on #1C1E21, above the tab bar', () => {
    render(<Toast message="We've sent a new email." />);
    const toast = screen.getByTestId('toast');
    expect(toast.querySelector('svg.lucide-circle-check')).toBeNull();
    expect(toast.firstElementChild).toHaveClass('bg-text', 'text-white');
    expect(toast).toHaveClass('bottom-tab-bar');
  });
});

describe('T-A11Y-1: Toast and screen readers (question 43)', () => {
  it('T-A11Y-1: the toast is hidden from screen readers and its message goes to the app-wide announcer', () => {
    render(
      <>
        <LiveAnnouncer />
        <Toast message="Reading saved." />
      </>,
    );
    expect(screen.getByTestId('toast')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('status')).toBe(screen.getByTestId('announcer'));
    expect(screen.getByTestId('announcer')).toHaveTextContent('Reading saved.');
  });
});
