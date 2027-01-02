import type { Mock } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useServiceWorkerUpdate } from '../../app/App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

vi.mock('./serviceWorkerRegistration', () => ({
  register: vi.fn(),
}));

vi.mock('../../app/Ergogen', () => {
  const MockErgogen = () => null;
  MockErgogen.displayName = 'MockErgogen';
  return {
    __esModule: true,
    default: MockErgogen,
  };
});

vi.mock('../welcome/Welcome', () => {
  const MockWelcome = () => null;
  MockWelcome.displayName = 'MockWelcome';
  return {
    __esModule: true,
    default: MockWelcome,
  };
});

describe('useServiceWorkerUpdate hook', () => {
  let mockReload: Mock;
  let originalNavigator: any;
  let mockAddEventListener: Mock;

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();

    // Mock window.location
    mockReload = vi.fn();
    Object.defineProperty(window, 'location', {
      value: {
        reload: mockReload,
        search: '',
      },
      writable: true,
    });

    // Mock navigator.serviceWorker
    mockAddEventListener = vi.fn();
    originalNavigator = global.navigator;
    Object.defineProperty(global, 'navigator', {
      value: {
        ...originalNavigator,
        serviceWorker: {
          addEventListener: mockAddEventListener,
        },
      },
      writable: true,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(global, 'navigator', {
      value: originalNavigator,
      writable: true,
    });
  });

  it('should register the service worker on mount', () => {
    renderHook(() => useServiceWorkerUpdate());
    expect(serviceWorkerRegistration.register).toHaveBeenCalledTimes(1);
  });

  it('should return undefined when there is no waiting registration', () => {
    const { result } = renderHook(() => useServiceWorkerUpdate());
    expect(result.current).toBeUndefined();
  });

  it('should return a reload callback when ?force_update is present', () => {
    Object.defineProperty(window, 'location', {
      value: {
        reload: mockReload,
        search: '?force_update',
      },
      writable: true,
    });

    const { result } = renderHook(() => useServiceWorkerUpdate());
    expect(result.current).toBeInstanceOf(Function);

    act(() => {
      result.current?.();
    });

    expect(mockReload).toHaveBeenCalledTimes(1);
  });

  it('should handle update when click is triggered with a waiting registration', () => {
    const mockPostMessage = vi.fn();
    const mockWaitingWorker = {
      postMessage: mockPostMessage,
    };
    const mockRegistration = {
      waiting: mockWaitingWorker,
    } as unknown as ServiceWorkerRegistration;

    let onUpdateCallback: any = null;
    (serviceWorkerRegistration.register as Mock).mockImplementation(
      (config) => {
        onUpdateCallback = config.onUpdate;
      }
    );

    const { result } = renderHook(() => useServiceWorkerUpdate());

    // Trigger onUpdate callback to simulate waiting service worker
    act(() => {
      onUpdateCallback?.(mockRegistration);
    });

    expect(result.current).toBeInstanceOf(Function);

    // Call the update handler
    act(() => {
      result.current?.();
    });

    // Verify controllerchange listener was added
    expect(mockAddEventListener).toHaveBeenCalledWith(
      'controllerchange',
      expect.any(Function)
    );

    // Verify message sent to waiting service worker
    expect(mockPostMessage).toHaveBeenCalledWith({ type: 'SKIP_WAITING' });

    // Retrieve the registered callback and invoke it to test reload trigger
    const registeredCallback = mockAddEventListener.mock.calls[0]?.[1];
    expect(mockReload).not.toHaveBeenCalled();

    act(() => {
      registeredCallback();
    });

    expect(mockReload).toHaveBeenCalledTimes(1);

    // Test refreshing guard by calling it again; should not trigger reload again
    act(() => {
      registeredCallback();
    });
    expect(mockReload).toHaveBeenCalledTimes(1);

    // Fast-forward safety timeout; should not trigger another reload since it was cleared or already reloaded
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(mockReload).toHaveBeenCalledTimes(1);
  });

  it('should trigger reload via safety fallback timeout if controllerchange does not fire', () => {
    const mockPostMessage = vi.fn();
    const mockWaitingWorker = {
      postMessage: mockPostMessage,
    };
    const mockRegistration = {
      waiting: mockWaitingWorker,
    } as unknown as ServiceWorkerRegistration;

    let onUpdateCallback: any = null;
    (serviceWorkerRegistration.register as Mock).mockImplementation(
      (config) => {
        onUpdateCallback = config.onUpdate;
      }
    );

    const { result } = renderHook(() => useServiceWorkerUpdate());

    act(() => {
      onUpdateCallback?.(mockRegistration);
    });

    expect(result.current).toBeInstanceOf(Function);

    act(() => {
      result.current?.();
    });

    expect(mockReload).not.toHaveBeenCalled();

    // Advance fake timers by 1000ms
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(mockReload).toHaveBeenCalledTimes(1);
  });

  it('should fallback to reload if there is no waiting worker when updated', () => {
    const mockRegistration = {
      waiting: null,
    } as unknown as ServiceWorkerRegistration;

    let onUpdateCallback: any = null;
    (serviceWorkerRegistration.register as Mock).mockImplementation(
      (config) => {
        onUpdateCallback = config.onUpdate;
      }
    );

    const { result } = renderHook(() => useServiceWorkerUpdate());

    act(() => {
      onUpdateCallback?.(mockRegistration);
    });

    expect(result.current).toBeInstanceOf(Function);

    act(() => {
      result.current?.();
    });

    // Should reload immediately as fallback
    expect(mockReload).toHaveBeenCalledTimes(1);
  });

  it('ignores duplicate update clicks so SKIP_WAITING and controllerchange are registered only once', () => {
    // Arrange
    const mockPostMessage = vi.fn();
    const mockRegistration = {
      waiting: { postMessage: mockPostMessage },
    } as unknown as ServiceWorkerRegistration;

    let onUpdateCallback: any = null;
    (serviceWorkerRegistration.register as Mock).mockImplementation(
      (config) => {
        onUpdateCallback = config.onUpdate;
      }
    );

    const { result } = renderHook(() => useServiceWorkerUpdate());
    act(() => {
      onUpdateCallback?.(mockRegistration);
    });

    // Act: click update chip twice rapidly
    act(() => {
      result.current?.();
      result.current?.();
    });

    // Assert
    expect(mockPostMessage).toHaveBeenCalledTimes(1);
    expect(mockAddEventListener).toHaveBeenCalledTimes(1);
  });
});
