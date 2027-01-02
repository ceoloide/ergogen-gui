import { act, renderHook } from '@testing-library/react';
import { openFilePicker, startTimer, useTransientFlag } from './timers';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('openFilePicker', () => {
  it('clicks the input before it returns', () => {
    // Arrange
    const input = document.createElement('input');
    const onClick = vi.fn();
    input.addEventListener('click', onClick);

    // Act
    openFilePicker(input);

    // Assert
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does nothing without an input', () => {
    expect(() => openFilePicker(null)).not.toThrow();
  });
});

describe('startTimer', () => {
  it('calls the function once, after the delay', () => {
    // Arrange
    const fn = vi.fn();

    // Act
    startTimer(100, fn);

    // Assert
    vi.advanceTimersByTime(99);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1000);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('does not call the function after a cancel', () => {
    // Arrange
    const fn = vi.fn();
    const cancel = startTimer(100, fn);

    // Act
    cancel();
    vi.advanceTimersByTime(100);

    // Assert
    expect(fn).not.toHaveBeenCalled();
  });
});

describe('useTransientFlag', () => {
  const renderFlag = () => {
    const { result, unmount } = renderHook(() => useTransientFlag(100));
    return {
      isOn: () => result.current[0],
      raise: () => {
        act(() => {
          result.current[1]();
        });
      },
      wait: (ms: number) => {
        act(() => {
          vi.advanceTimersByTime(ms);
        });
      },
      unmount,
    };
  };

  it('turns itself off after the delay', () => {
    // Arrange
    const flag = renderFlag();
    expect(flag.isOn()).toBe(false);

    // Act
    flag.raise();

    // Assert
    flag.wait(99);
    expect(flag.isOn()).toBe(true);
    flag.wait(1);
    expect(flag.isOn()).toBe(false);
  });

  it('starts the delay again when it is raised again', () => {
    // Arrange
    const flag = renderFlag();
    flag.raise();
    flag.wait(60);

    // Act
    flag.raise();

    // Assert
    flag.wait(99);
    expect(flag.isOn()).toBe(true);
    flag.wait(1);
    expect(flag.isOn()).toBe(false);
  });

  it('leaves no timer after an unmount', () => {
    // Arrange
    const flag = renderFlag();
    flag.raise();

    // Act
    flag.unmount();

    // Assert
    expect(vi.getTimerCount()).toBe(0);
  });
});
