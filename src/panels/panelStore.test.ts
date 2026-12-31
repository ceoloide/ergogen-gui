// @vitest-environment node
import {
  getPanels,
  resetPanels,
  setPanels,
  subscribeToPanels,
} from './panelStore';

describe('panel store', () => {
  it('starts with only the configuration and the downloads open', () => {
    expect(getPanels()).toEqual({
      showSettings: false,
      isBulkDownloadOpen: false,
      showSideNav: false,
      showConfig: true,
      showDownloads: true,
    });
  });

  it('changes the panels it gets and leaves the others, until a reset', () => {
    // Arrange
    const initial = getPanels();

    // Act
    setPanels({ showSettings: true });
    setPanels({ showConfig: false });
    const changed = getPanels();
    resetPanels();

    // Assert
    expect(changed).toEqual({
      ...initial,
      showSettings: true,
      showConfig: false,
    });
    expect(getPanels()).toEqual(initial);
  });

  it('calls a listener after each change until it unsubscribes', () => {
    // Arrange
    const seen: boolean[] = [];
    const unsubscribe = subscribeToPanels(() =>
      seen.push(getPanels().showSideNav)
    );

    // Act
    setPanels({ showSideNav: true });
    setPanels({ showSideNav: false });
    unsubscribe();
    setPanels({ showSideNav: true });

    // Assert
    expect(seen).toEqual([true, false]);
  });
});
