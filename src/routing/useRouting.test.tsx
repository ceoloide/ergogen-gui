import { act, renderHook } from '@testing-library/react';
import {
  BOARD,
  createFakeAutorouter,
  routed,
} from '../../tests/fakeAutorouter';
import { setSetting } from '../features/settings/settingsStore';
import { connectRouting, startAutoroute } from './routingStore';
import { useRoutedResults, useRouting } from './useRouting';

const connect = () => {
  setSetting('autorouting', true);
  const autorouter = createFakeAutorouter();
  connectRouting(autorouter.factory);
  return autorouter;
};

const pcbs = { board: BOARD };

afterEach(() => localStorage.clear());

it('renders again only when the selected value changes', async () => {
  // Arrange
  const autorouter = connect();
  let renders = 0;
  const { result } = renderHook(() => {
    renders += 1;
    return useRouting(({ routedPcbs }) => routedPcbs);
  });

  // Act
  act(() => startAutoroute('board', pcbs));
  const rendersWhileRouting = renders;
  await act(async () => autorouter.callAt(0).resolve(routed()));

  // Assert
  expect(rendersWhileRouting).toBe(1);
  expect(renders).toBe(2);
  expect(Object.keys(result.current)).toEqual(['board_routed']);
});

it('adds the routed boards to the generated results, which stay the same without any', async () => {
  // Arrange
  const autorouter = connect();
  const rawResults = { pcbs };
  const { result } = renderHook(() => useRoutedResults(rawResults));
  const before = result.current.results;

  // Act
  act(() => startAutoroute('board', pcbs));
  await act(async () => autorouter.callAt(0).resolve(routed()));

  // Assert
  expect(before).toBe(rawResults);
  expect(result.current).toEqual({
    results: {
      pcbs: { board: BOARD, board_routed: routed().pcb },
      pcbDsns: { board: '(pcb board.dsn)' },
      pcbSess: { board: '(session board.ses)' },
    },
    routedExposedNames: { board_routed: 'board_routed' },
  });
});
