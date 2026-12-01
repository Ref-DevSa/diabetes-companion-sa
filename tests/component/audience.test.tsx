import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import { AppRoutes } from '../../src/App';
import { fakeSession, renderWithProviders } from '../helpers/render';

// Section 18, question 44: the app is made for adults with Type 2 diabetes. Type 1 and diabetes in
// pregnancy follow different medical rules (insulin, ketones, stricter targets in pregnancy), so Home
// and Sign up say so plainly before anyone relies on the app.

const audience =
  "Made for adults with Type 2 diabetes. Do you have Type 1 diabetes, or diabetes in pregnancy? Then some of this may not be right for you. Follow your clinic's advice.";

describe('T-AUD-1: who the app is for', () => {
  it('T-AUD-1: Home tells a Visitor, inside the hero, right under the hero text', () => {
    renderWithProviders(<AppRoutes />, { route: '/' });
    const hero = screen.getByRole('heading', { level: 1, name: 'Understand diabetes. Track your day.' }).closest('section') as HTMLElement;
    expect(within(hero).getByText(audience)).toBeInTheDocument();
    const text = hero.textContent ?? '';
    expect(text.indexOf('Short, simple help')).toBeLessThan(text.indexOf(audience));
    expect(text.indexOf(audience)).toBeLessThan(text.indexOf('Create free account'));
  });

  it('T-AUD-1: Home tells a logged-in User too', () => {
    renderWithProviders(<AppRoutes />, { route: '/', auth: { session: fakeSession } });
    expect(screen.getByText(audience)).toBeInTheDocument();
  });

  it('T-AUD-2: Sign up says it under the title, before the form', () => {
    renderWithProviders(<AppRoutes />, { route: '/sign-up' });
    const notice = screen.getByText(audience);
    const email = screen.getByLabelText('Email');
    expect(notice.compareDocumentPosition(email) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
