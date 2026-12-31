import DownloadRow from '../atoms/DownloadRow';
import { Preview } from '../types/preview';
import yaml from 'js-yaml';
import styled from 'styled-components';
import { useConfigs } from '../configs/useConfigs';
import { useGeneration } from '../generation/useGeneration';
import type { RoutingState } from '../routing/routingReducer';
import {
  cancelAutoroute,
  deleteRoutedPcb,
  startAutoroute,
} from '../routing/routingStore';
import { useRoutedResults, useRouting } from '../routing/useRouting';
import { Dispatch, SetStateAction } from 'react';
import type { Settings } from '../settings/settingsRegistry';
import { useSetting } from '../settings/useSetting';
import { theme } from '../theme/theme';
import {
  autorouteEligibility,
  routedFreshness,
  type RoutingJob,
} from '../utils/autorouting';
import { serializeAutoroutingSettings } from '../utils/jlcpcbRules';

const Title = styled.h3`
  font-size: ${theme.fontSizes.base};
  font-weight: ${theme.fontWeights.semiBold};
  color: ${theme.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`;

/**
 * A styled container for the list of downloads.
 * It allows for vertical scrolling if the content overflows.
 */
const DownloadsContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`;

const NoOutputs = styled.div`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`;

/**
 * Props for the Downloads component.
 * @typedef {object} Props
 * @property {Dispatch<SetStateAction<Preview>>} setPreview - Function to set the active file preview.
 */
type Props = {
  setPreview: Dispatch<SetStateAction<Preview>>;
  previewKey: string;
  'data-testid'?: string;
};

/**
 * Represents a single downloadable file object.
 * @typedef {object} DownloadObj
 * @property {string} fileName - The name of the file without the extension.
 * @property {string} extension - The file extension.
 * @property {string} content - The content of the file.
 * @property {string} [previewKey] - An optional key for identifying the preview.
 * @property {Preview} [preview] - An optional preview object.
 * @property {string} rowKey - The React key of the row. It names the section
 * of the row and its file, such as `outline:demo.dxf`, because two sections
 * can show files of the same name. A routed board keeps the key of its pending
 * row, so the row updates in place when the routing completes.
 * The other properties show the routing of a PCB, as DownloadRow describes them.
 */
type DownloadObj = {
  rowKey: string;
  fileName: string;
  extension: string;
  content: string | ArrayBuffer | Uint8Array;
  previewKey?: string;
  preview?: Preview | undefined;
  pending?: boolean;
  freshness?: 'stale' | 'orphaned' | undefined;
  onAutoroute?: () => void;
  autorouteDisabled?: 'busy' | 'unsupported' | undefined;
  onRefresh?: (() => void) | undefined;
  onDelete?: () => void;
  onCancel?: () => void;
  progressLabel?: string;
};

// A narrow Outputs panel wraps a long label only between its parts.
const keepTogether = (part: string): string => part.replaceAll(' ', '\u00a0');

const conflictsLabelOf = (conflicts: number): string => {
  if (conflicts === 0) return 'no conflicts';
  return conflicts === 1 ? '1 conflict' : `${conflicts} conflicts`;
};

/**
 * How far a routing job is. The first pass shows the nets that are routed so
 * far. Each later pass negotiates the conflicts between nets, so it shows the
 * pass and the conflicts left, and the nets only while some are unrouted.
 */
const progressLabelOf = (job: RoutingJob): string => {
  if (job.state === 'queued') return 'Queued';
  const { phase, pass = 0, conflicts = 0, netsRouted = 0, netsTotal } = job;
  if (phase === 'prepare') return 'Preparing';
  if (phase === 'finalize') return 'Finalizing';
  if (netsTotal === undefined) return 'Routing';
  const nets = `${netsRouted}/${netsTotal} nets`;
  if (pass <= 1) return nets;
  const parts = [`Pass ${pass}`, conflictsLabelOf(conflicts)];
  if (netsRouted < netsTotal) parts.push(nets);
  return parts.map(keepTogether).join(' · ');
};

/**
 * An array of DownloadObj.
 * @typedef {DownloadObj[]} DownloadArr
 */
type DownloadArr = Array<DownloadObj>;

/**
 * A component that generates and displays a list of downloadable files from the Ergogen results.
 * It processes the results of the last generation, with the routed boards, and creates DownloadRow components for each output file.
 *
 * @param {Props} props - The props for the component.
 * @returns {JSX.Element} A list of downloads.
 */
const Downloads = ({
  setPreview,
  previewKey,
  'data-testid': dataTestId,
}: Props) => {
  const downloads: DownloadArr = [];
  const rawResults = useGeneration((state) => state.results);
  const { results, routedExposedNames } = useRoutedResults(rawResults);
  const configInput = useConfigs((state) => state.configInput);
  const [debug] = useSetting('debug');
  const [stlPreview] = useSetting('stlPreview');
  const [kicanvasPreview] = useSetting('kicanvasPreview');
  const [autorouting] = useSetting('autorouting');
  const [autoroutingSettings] = useSetting('autoroutingSettings');
  const routedPcbs = useRouting((state) => state.routedPcbs);
  const routingJobs = useRouting((state) => state.routingJobs);

  if (results?.demo) {
    downloads.push(
      {
        rowKey: 'meta:raw.txt',
        fileName: 'raw',
        extension: 'txt',
        content: configInput,
        previewKey: 'raw',
        preview: {
          key: 'raw',
          extension: 'txt',
          content: configInput,
        },
      },
      {
        rowKey: 'meta:canonical.yaml',
        fileName: 'canonical',
        extension: 'yaml',
        content: yaml.dump(results.canonical),
        previewKey: 'canonical',
        preview: {
          key: 'canonical',
          extension: 'yaml',
          content: yaml.dump(results.canonical),
        },
      },
      {
        rowKey: 'demo:demo.dxf',
        fileName: 'demo',
        extension: 'dxf',
        content: results.demo?.dxf ?? '',
        previewKey: 'demo.svg',
        preview: {
          key: 'demo.svg',
          extension: 'svg',
          content: results.demo?.svg ?? '',
        },
      },
      {
        rowKey: 'meta:points.yaml',
        fileName: 'points',
        extension: 'yaml',
        content: yaml.dump(results.points),
        previewKey: 'points',
        preview: {
          key: 'points',
          extension: 'yaml',
          content: yaml.dump(results.points),
        },
      },
      {
        rowKey: 'meta:units.yaml',
        fileName: 'units',
        extension: 'yaml',
        content: yaml.dump(results.units),
        previewKey: 'units',
        preview: {
          key: 'units',
          extension: 'yaml',
          content: yaml.dump(results.units),
        },
      }
    );
  }

  if (results?.outlines) {
    for (const [name, outline] of Object.entries(results.outlines)) {
      downloads.push({
        rowKey: `outline:${name}.dxf`,
        fileName: name,
        extension: 'dxf',
        content: outline.dxf ?? '',
        previewKey: `outlines.${name}.svg`,
        preview: {
          key: `outlines.${name}.svg`,
          extension: 'svg',
          content: outline.svg ?? '',
        },
      });
    }
  }

  if (results?.cases) {
    for (const [name, caseObj] of Object.entries(results.cases)) {
      downloads.push({
        rowKey: `case:${name}.jscad`,
        fileName: name,
        extension: 'jscad',
        content: caseObj.jscad ?? '',
        previewKey: `cases.${name}`,
        preview: {
          key: `cases.${name}`,
          extension: 'jscad',
          content: caseObj.jscad ?? '',
        },
      });
      // Always add STL entry if there's JSCAD
      // STL might be pending (undefined) or ready (string)
      if (stlPreview && caseObj.jscad) {
        const stlReady = !!caseObj.stl;
        downloads.push({
          rowKey: `case:${name}.stl`,
          fileName: name,
          extension: 'stl',
          content: caseObj.stl ?? '',
          previewKey: stlReady ? `cases.${name}.stl` : '',
          preview: stlReady
            ? {
                key: `cases.${name}.stl`,
                extension: 'stl',
                content: caseObj.stl ?? '',
              }
            : undefined,
        });
      }
    }
  }

  const pcbDownload = (name: string, pcb: string): DownloadObj => {
    const pcbString = String(pcb);
    const match = pcbString.match(/version "?([0-9]+)"?/);
    const version = match && match.length > 1 ? Number(match[1]) : -1;
    return {
      rowKey: `pcb:${name}.kicad_pcb`,
      fileName: name,
      extension: 'kicad_pcb',
      content: pcb,
      previewKey: kicanvasPreview && version > 20240101 ? `pcbs.${name}` : '',
      preview:
        kicanvasPreview && version > 20240101
          ? {
              key: `pcbs.${name}`,
              extension: 'kicad_pcb',
              content: pcb,
            }
          : undefined,
    };
  };

  if (!autorouting) {
    for (const [name, pcb] of Object.entries(results?.pcbs ?? {})) {
      downloads.push(pcbDownload(name, pcb));
    }
  } else {
    downloads.push(
      ...routingDownloads(
        { results, hasRawResults: rawResults !== null, routedExposedNames },
        { routedPcbs, routingJobs },
        { debug, autoroutingSettings },
        pcbDownload
      )
    );
  }

  const visibleDownloads = downloads.filter((download) => {
    if (!debug) {
      if (download.fileName.startsWith('_')) return false;

      // Ignore the following combinations of file names and extensions:
      const ignore: { [key: string]: string } = {
        units: 'yaml',
        points: 'yaml',
        canonical: 'yaml',
        raw: 'txt',
      };
      if (ignore[download.fileName] === download.extension) return false;

      // Hide JSCAD files when stlPreview is true and debug is false
      if (stlPreview && download.extension === 'jscad') {
        return false;
      }
    }
    return true;
  });

  return (
    <DownloadsContainer data-testid={dataTestId}>
      <Title>Outputs</Title>
      {visibleDownloads.length > 0 ? (
        keyedRows(visibleDownloads).map(({ key, row }) => (
          <DownloadRow
            key={key}
            {...row}
            setPreview={setPreview}
            previewKey={previewKey}
            data-testid={dataTestId && `${dataTestId}-${row.fileName}`}
          />
        ))
      ) : (
        <NoOutputs>No outputs</NoOutputs>
      )}
    </DownloadsContainer>
  );
};

/**
 * Pairs each row with its React key, its `rowKey`. If an earlier row has the
 * same `rowKey`, the key gets `#2`, `#3` and so on, so that no two rows share
 * a key and React never keeps a row that is gone.
 */
const keyedRows = (downloads: DownloadArr) => {
  const counts = new Map<string, number>();
  return downloads.map(({ rowKey, ...row }) => {
    const count = (counts.get(rowKey) ?? 0) + 1;
    counts.set(rowKey, count);
    return { key: count === 1 ? rowKey : `${rowKey}#${count}`, row };
  });
};

/** The key of the row of a routed board, which its pending row shares. */
const routedRowKey = (routedName: string) => `routed:${routedName}.kicad_pcb`;

/**
 * The PCB rows while autorouting is on. Each generated board that can route
 * gets an Autoroute button. A board being routed for the first time gets a
 * pending row right after its source, and a routed board being routed again
 * shows as pending. A routed board follows its source and says when it is out
 * of date; with Debug on, the DSN and the SES that made it follow it.
 */
const routingDownloads = (
  {
    results,
    hasRawResults,
    routedExposedNames,
  }: ReturnType<typeof useRoutedResults> & { hasRawResults: boolean },
  { routedPcbs, routingJobs }: Pick<RoutingState, 'routedPcbs' | 'routingJobs'>,
  {
    debug,
    autoroutingSettings,
  }: Pick<Settings, 'debug' | 'autoroutingSettings'>,
  pcbDownload: (name: string, pcb: string) => DownloadObj
): DownloadObj[] => {
  const routedNameOf = new Map(
    Object.entries(routedExposedNames).map(([routedName, exposedName]) => [
      exposedName,
      routedName,
    ])
  );
  const allPcbs = Object.entries(results?.pcbs ?? {});
  const rawPcbs = Object.fromEntries(
    allPcbs.filter(([name]) => !routedNameOf.has(name))
  );
  const settingsKey = serializeAutoroutingSettings(autoroutingSettings);
  const jobs = Object.values(routingJobs);

  const pendingFields = (job: RoutingJob) => ({
    pending: true,
    progressLabel: progressLabelOf(job),
    onCancel: () => cancelAutoroute(job.routedName),
  });
  // A job for a board that has no routed board yet shows as a row of its own.
  const placeholder = (job: RoutingJob): DownloadObj => ({
    rowKey: routedRowKey(job.routedName),
    fileName: job.routedName,
    extension: 'kicad_pcb',
    content: '',
    ...pendingFields(job),
  });
  const isNewJob = (job: RoutingJob) =>
    !Object.hasOwn(routedPcbs, job.routedName);

  const downloads: DownloadObj[] = [];
  for (const [name, pcb] of allPcbs) {
    const routedName = routedNameOf.get(name);
    if (routedName === undefined) {
      const eligibility = autorouteEligibility(name, routedPcbs, pcb);
      const isBusy = jobs.some((job) => job.sourceName === name);
      downloads.push(
        eligibility === 'none'
          ? pcbDownload(name, pcb)
          : {
              ...pcbDownload(name, pcb),
              onAutoroute: () => startAutoroute(name, rawPcbs),
              autorouteDisabled:
                eligibility === 'unsupported'
                  ? 'unsupported'
                  : isBusy
                    ? 'busy'
                    : undefined,
            }
      );
      downloads.push(
        ...jobs
          .filter((job) => job.sourceName === name && isNewJob(job))
          .map(placeholder)
      );
      continue;
    }

    const entry = routedPcbs[routedName];
    const job = routingJobs[routedName];
    const routedRow = {
      ...pcbDownload(name, pcb),
      rowKey: routedRowKey(routedName),
    };
    if (job) {
      downloads.push({ ...routedRow, ...pendingFields(job) });
      continue;
    }
    if (!entry) continue;
    const freshness = routedFreshness(
      entry,
      hasRawResults ? rawPcbs : undefined,
      settingsKey
    );
    const outOfDate = freshness === 'fresh' ? undefined : freshness;
    downloads.push({
      ...routedRow,
      freshness: outOfDate,
      onRefresh:
        freshness === 'stale' && rawPcbs[entry.sourceName]
          ? () => startAutoroute(entry.sourceName, rawPcbs)
          : undefined,
      onDelete: () => deleteRoutedPcb(routedName),
    });
    if (debug) {
      for (const { extension, text, key } of [
        {
          extension: 'dsn',
          text: entry.dsn,
          key: `pcbDsns.${entry.sourceName}`,
        },
        {
          extension: 'ses',
          text: entry.ses,
          key: `pcbSess.${entry.sourceName}`,
        },
      ]) {
        downloads.push({
          rowKey: `companion:${entry.sourceName}.${extension}`,
          fileName: entry.sourceName,
          extension,
          content: text,
          previewKey: key,
          preview: { key, extension, content: text },
          freshness: outOfDate,
        });
      }
    }
  }
  // A job whose source board is gone comes last.
  downloads.push(
    ...jobs
      .filter((job) => !Object.hasOwn(rawPcbs, job.sourceName) && isNewJob(job))
      .map(placeholder)
  );
  return downloads;
};

export default Downloads;
