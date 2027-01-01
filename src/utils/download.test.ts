import { renderHook } from '@testing-library/react';
import { downloadBlob, useObjectUrl } from './download';

let liveUrls: Map<string, Blob | MediaSource>;

beforeEach(() => {
  vi.useFakeTimers();
  liveUrls = new Map();
  let count = 0;
  vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
    count += 1;
    const url = `blob:http://localhost/${count}`;
    liveUrls.set(url, blob);
    return url;
  });
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation((url) => {
    liveUrls.delete(url);
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('downloadBlob', () => {
  it('clicks a download link to the blob, and then removes the link', () => {
    // Arrange
    const blob = new Blob(['points: {}']);
    const clicked: { name: string; file: unknown; attached: boolean }[] = [];
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement
    ) {
      clicked.push({
        name: this.download,
        file: liveUrls.get(this.href),
        attached: this.isConnected,
      });
    });

    // Act
    downloadBlob(blob, 'config.yaml');

    // Assert
    expect(clicked).toEqual([
      { name: 'config.yaml', file: blob, attached: true },
    ]);
    expect(document.querySelector('a')).toBeNull();
  });

  it('keeps the URL while the download can still start, and then revokes it', () => {
    // Arrange
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    // Act
    downloadBlob(new Blob(['points: {}']), 'config.yaml');

    // Assert
    vi.advanceTimersByTime(30_000);
    expect(liveUrls.size).toBe(1);
    vi.runAllTimers();
    expect(liveUrls.size).toBe(0);
  });

  it('removes the link and revokes the URL when the click throws', () => {
    // Arrange
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {
      throw new Error('blocked download');
    });

    // Act
    const download = () => downloadBlob(new Blob(['solid']), 'broken.stl');

    // Assert
    expect(download).toThrow('blocked download');
    expect(document.querySelector('a')).toBeNull();
    vi.runAllTimers();
    expect(liveUrls.size).toBe(0);
  });
});

describe('useObjectUrl', () => {
  it('keeps one live URL for the current blob, and none after an unmount', () => {
    // Arrange
    const first = new Blob(['first']);
    const second = new Blob(['second']);
    const { result, rerender, unmount } = renderHook(
      ({ blob }) => useObjectUrl(blob),
      { initialProps: { blob: first } }
    );
    const firstUrl = result.current;

    // Act & Assert
    expect([...liveUrls]).toEqual([[firstUrl, first]]);
    rerender({ blob: first });
    expect(result.current).toBe(firstUrl);
    rerender({ blob: second });
    expect(result.current).not.toBe(firstUrl);
    expect([...liveUrls]).toEqual([[result.current, second]]);
    unmount();
    expect(liveUrls.size).toBe(0);
  });
});
