import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppRoutes } from '../../src/App';
import * as content from '../../src/data/content';
import { ok } from '../../src/lib/errors';
import { fakeResources, fakeSafetyItems, fakeTips, fakeTopics } from '../helpers/contentFixtures';
import { renderWithProviders } from '../helpers/render';

// Section 18, question 42: the live demo shows labelled content that no healthcare professional has
// reviewed yet (gate L1 open). With VITE_DEMO_CONTENT=true the screens say so and claim no review date.

vi.mock('../../src/data/content', async (importOriginal) => {
  const original = await importOriginal<typeof import('../../src/data/content')>();
  return { ...original, listTopics: vi.fn(), listSafetyItems: vi.fn(), listResources: vi.fn(), listFamilyTips: vi.fn() };
});

const demoNotice = 'Demo version: this health information has not yet been checked by a healthcare professional.';

function open(route: string) {
  return renderWithProviders(<AppRoutes />, { route });
}

describe('Demo content switch (question 42)', () => {
  beforeEach(() => {
    vi.mocked(content.listTopics).mockReset().mockResolvedValue(ok(fakeTopics));
    vi.mocked(content.listSafetyItems).mockReset().mockResolvedValue(ok(fakeSafetyItems));
    vi.mocked(content.listResources).mockReset().mockResolvedValue(ok(fakeResources));
    vi.mocked(content.listFamilyTips).mockReset().mockResolvedValue(ok(fakeTips));
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  describe('switched on', () => {
    beforeEach(() => {
      vi.stubEnv('VITE_DEMO_CONTENT', 'true');
    });

    it('T-DEMO-1: S5 shows the demo notice, and an open Topic claims no review date', async () => {
      const user = userEvent.setup();
      open('/learn');
      await user.click(await screen.findByRole('button', { name: /What is diabetes\?/ }));
      expect(screen.getByText(demoNotice)).toBeInTheDocument();
      expect(screen.queryByText(/Content last reviewed/)).not.toBeInTheDocument();
    });

    it('T-DEMO-2: S6 keeps the emergency box first, shows the demo notice and claims no review date', async () => {
      open('/safety');
      expect(await screen.findByText(demoNotice)).toBeInTheDocument();
      await screen.findByText(fakeSafetyItems[0]!.text);
      const main = screen.getByRole('main');
      expect(main.firstElementChild?.firstElementChild).toBe(screen.getByRole('region', { name: 'In an emergency, get help now' }));
      expect(screen.queryByText(/Content last reviewed/)).not.toBeInTheDocument();
    });

    it('T-DEMO-3: S7 shows the demo notice', async () => {
      open('/help');
      await screen.findByRole('article', { name: 'Diabetes South Africa' });
      expect(screen.getByText(demoNotice)).toBeInTheDocument();
    });
  });

  describe('switched off (the default)', () => {
    it.each(['/learn', '/safety', '/help'])('T-DEMO-4: %s shows no demo notice', async (route) => {
      open(route);
      await screen.findByRole('heading', { level: 1 });
      await vi.waitFor(() => expect(screen.queryByTestId('loading-placeholder')).not.toBeInTheDocument());
      expect(screen.queryByText(demoNotice)).not.toBeInTheDocument();
    });
  });
});
