import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppRoutes } from '../../src/App';
import { LiveAnnouncer, announce } from '../../src/components/LiveAnnouncer';
import * as readingsData from '../../src/data/readings';
import { ok } from '../../src/lib/errors';
import { fakeReadings } from '../helpers/readingFixtures';
import { fakeSession, renderWithProviders } from '../helpers/render';

// Section 18, question 43 (inclusive access). Screen readers (TalkBack) reliably read a live region only
// when it is already on the page before its text changes. A toast that appears with its text already
// inside is often not read at all, so a blind User would not hear "Your reading is very high".

vi.mock('../../src/data/readings', () => ({
  listReadings: vi.fn(),
  addReading: vi.fn(),
  updateReading: vi.fn(),
  deleteReading: vi.fn(),
}));

const veryHighMessage = 'Your reading is very high. Talk to your clinic today.';

describe('T-A11Y-1: messages are spoken by screen readers', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-10-27T07:41:00Z'));
    vi.mocked(readingsData.listReadings).mockReset().mockResolvedValue(ok({ readings: fakeReadings, hasMore: false }));
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('T-A11Y-1: the announcer is on the page, empty, before anything happens', async () => {
    renderWithProviders(<AppRoutes />, { route: '/diary', auth: { session: fakeSession } });
    await screen.findByText('6.8', { selector: '[data-part="value"]' });
    const region = screen.getByTestId('announcer');
    expect(region).toHaveAttribute('role', 'status');
    expect(region).toHaveAttribute('aria-live', 'polite');
    expect(region).toHaveClass('sr-only');
    expect(region).toHaveTextContent('');
  });

  it('T-A11Y-1: saving a Very high Reading puts the flag message into that same announcer', async () => {
    vi.mocked(readingsData.addReading).mockResolvedValue(
      ok({ id: 'vh', value: 14.6, when: 'fasting' as const, takenAt: new Date().toISOString(), note: null }),
    );
    const user = userEvent.setup();
    renderWithProviders(<AppRoutes />, { route: '/diary', auth: { session: fakeSession } });
    await screen.findByText('6.8', { selector: '[data-part="value"]' });
    const region = screen.getByTestId('announcer');

    await user.click(screen.getAllByRole('button', { name: 'Add reading' })[0]!);
    await user.type(screen.getByLabelText('Reading (mmol/L)'), '14.6');
    await user.selectOptions(screen.getByLabelText('When'), 'fasting');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    await waitFor(() => expect(region).toHaveTextContent(veryHighMessage));
    expect(screen.getByTestId('announcer')).toBe(region); // the same element, not a new one
    expect(screen.getByTestId('toast')).toHaveAttribute('aria-hidden', 'true'); // spoken once, not twice
  });

  it('T-A11Y-1: the same message twice is spoken twice (its text node is replaced)', () => {
    render(<LiveAnnouncer />);
    act(() => announce('Reading saved.'));
    const first = screen.getByTestId('announcer').firstElementChild;
    act(() => announce('Reading saved.'));
    const second = screen.getByTestId('announcer').firstElementChild;
    expect(second).toHaveTextContent('Reading saved.');
    expect(second).not.toBe(first);
  });
});
