// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App';
import { emptyWorkspace } from '../src/lib/model';

const workspaceState = vi.hoisted(() => ({
  data: {} as ReturnType<typeof emptyWorkspace>,
  loaded: true,
  saving: false,
  syncState: 'local' as const,
  error: '',
  savedAt: '',
  needsRecovery: false,
  update: vi.fn(),
  recover: vi.fn(),
  triggerSync: vi.fn(async () => false),
  flush: vi.fn(async () => {})
}));

vi.mock('../src/lib/workspace', () => ({
  useWorkspace: () => workspaceState
}));

vi.mock('../src/lib/auth', () => ({
  useAuth: () => ({
    user: null,
    isLoading: false,
    token: null,
    invalidateSession: vi.fn(),
    signIn: vi.fn(),
    signOut: vi.fn(),
    authError: ''
  })
}));

vi.mock('virtual:pwa-register', () => ({
  registerSW: () => vi.fn()
}));

beforeAll(() => {
  if (!window.matchMedia) {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn()
      })
    });
  }
});

beforeEach(() => {
  workspaceState.data = emptyWorkspace();
  workspaceState.error = 'Cloud save unavailable. Changes remain on this device.';
});

afterEach(() => {
  cleanup();
});

describe('Workspace status banner', () => {
  it('shows a closable dismiss control instead of the Backups button and resets after recovery', () => {
    const view = render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    const alert = screen.getByRole('alert');
    expect(alert.textContent).toContain('Cloud save unavailable. Changes remain on this device.');
    expect(screen.queryByRole('button', { name: /Backups/i })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }));
    expect(screen.queryByRole('alert')).toBeNull();

    workspaceState.error = '';
    view.rerender(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    workspaceState.error = 'Cloud save unavailable. Changes remain on this device.';
    view.rerender(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('alert').textContent).toContain(
      'Cloud save unavailable. Changes remain on this device.'
    );
  });
});
