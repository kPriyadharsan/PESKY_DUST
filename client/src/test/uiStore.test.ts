import { describe, expect, it } from 'vitest';
import { createInitialUiState, uiReducer } from '../state/uiStore.tsx';

describe('uiReducer overlay exclusivity & menu levels (M1)', () => {
  it('prevents conflicting major overlays between menu, cart, and demo notice', () => {
    let state = createInitialUiState({ noticeDismissed: false });

    state = uiReducer(state, { type: 'OPEN_MENU' });
    expect(state.activeOverlay).toBe('menu');

    state = uiReducer(state, { type: 'OPEN_CART' });
    expect(state.activeOverlay).toBe('cart');

    state = uiReducer(state, { type: 'OPEN_DEMO_NOTICE' });
    expect(state.activeOverlay).toBe('demo-notice');

    state = uiReducer(state, { type: 'TOGGLE_MENU' });
    expect(state.activeOverlay).toBe('menu');

    state = uiReducer(state, { type: 'CLOSE_OVERLAYS' });
    expect(state.activeOverlay).toBe('none');
  });

  it('navigates across all three menu levels and resets cleanly on close', () => {
    let state = createInitialUiState();
    state = uiReducer(state, { type: 'OPEN_MENU' });
    expect(state.menuLevel).toBe('main');

    state = uiReducer(state, { type: 'MENU_GO_COLLECTION' });
    expect(state.menuLevel).toBe('collection');

    state = uiReducer(state, { type: 'MENU_GO_CATEGORY', category: 'objects' });
    expect(state.menuLevel).toBe('category');
    expect(state.menuCategory).toBe('objects');

    state = uiReducer(state, { type: 'MENU_GO_BACK' });
    expect(state.menuLevel).toBe('collection');

    state = uiReducer(state, { type: 'MENU_GO_BACK' });
    expect(state.menuLevel).toBe('main');

    state = uiReducer(state, { type: 'MENU_GO_COLLECTION' });
    state = uiReducer(state, { type: 'CLOSE_OVERLAYS' });
    expect(state.activeOverlay).toBe('none');
    expect(state.menuLevel).toBe('main');
  });
});
