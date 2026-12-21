import DownloadRow from '../atoms/DownloadRow';
import { Preview } from '../types/preview';
import yaml from 'js-yaml';
import styled from 'styled-components';
import { useConfigContext } from '../context/ConfigContext';
import { Dispatch, SetStateAction } from 'react';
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
 * The other properties show the routing of a PCB, as DownloadRow describes them.
 */
type DownloadObj = {
  fileName: string;
  extension: string;
  content: string | ArrayBuffer | Uint8Array;
  previewKey?: string;
  preview?: Preview;
  pending?: boolean;
  freshness?: 'stale' | 'orphaned';
  onAutoroute?: () => void;
  autorouteDisabled?: 'busy' | 'unsupported';
  onRefresh?: () => void;
  onDelete?: () => void;
  onCancel?: () => void;
  progressLabel?: string;
};

/** How far a routing job is: queued, or the nets that are routed so far. */
const progressLabelOf = (job: RoutingJob): string => {
  if (job.state === 'queued') return 'Queued';
  if (job.netsTotal === undefined) return 'Routing';
  return `${job.netsRouted ?? 0}/${job.netsTotal} nets`;
};

/**
 * An array of DownloadObj.
 * @typedef {DownloadObj[]} DownloadArr
 */
type DownloadArr = Array<DownloadObj>;

/**
 * A component that generates and displays a list of downloadable files from the Ergogen results.
 * It processes the results from the ConfigContext and creates DownloadRow components for each output file.
 *
 * @param {Props} props - The props for the component.
 * @returns {JSX.Element | null} A list of downloads or null if the context is not available.
 */
const Downloads = ({
  setPreview,
  previewKey,
  'data-testid': dataTestId,
}: Props) => {
  const downloads: DownloadArr = [];
  const configContext = useConfigContext();
  if (!configContext) return null;

  const { configInput, results } = configContext;
  if (results?.demo) {
    downloads.push(
      {
        fileName: 'raw',
        extension: 'txt',
        content: configInput ?? '',
        previewKey: 'raw',
        preview: {
          key: 'raw',
          extension: 'txt',
          content: configInput ?? '',
        },
      },
      {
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
      if (configContext.stlPreview && caseObj.jscad) {
        const stlReady = !!caseObj.stl;
        downloads.push({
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
      fileName: name,
      extension: 'kicad_pcb',
      content: pcb,
      previewKey:
        configContext.kicanvasPreview && version > 20240101
          ? `pcbs.${name}`
          : '',
      preview:
        configContext.kicanvasPreview && version > 20240101
          ? {
              key: `pcbs.${name}`,
              extension: 'kicad_pcb',
              content: pcb,
            }
          : undefined,
    };
  };

  if (!configContext.autorouting) {
    for (const [name, pcb] of Object.entries(results?.pcbs ?? {})) {
      downloads.push(pcbDownload(name, pcb));
    }
  } else {
    downloads.push(...routingDownloads(configContext, pcbDownload));
  }

  const visibleDownloads = downloads.filter((download) => {
    if (!configContext.debug) {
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
      if (configContext.stlPreview && download.extension === 'jscad') {
        return false;
      }
    }
    return true;
  });

  return (
    <DownloadsContainer data-testid={dataTestId}>
      <Title>Outputs</Title>
      {visibleDownloads.length > 0 ? (
        visibleDownloads.map((download) => (
          <DownloadRow
            key={`${download.fileName}.${download.extension}`}
            {...download}
            setPreview={setPreview}
            previewKey={previewKey}
            data-testid={dataTestId && `${dataTestId}-${download.fileName}`}
          />
        ))
      ) : (
        <NoOutputs>No outputs</NoOutputs>
      )}
    </DownloadsContainer>
  );
};

/**
 * The PCB rows while autorouting is on. Each generated board that can route
 * gets an Autoroute button. A board being routed for the first time gets a
 * pending row right after its source, and a routed board being routed again
 * shows as pending. A routed board follows its source and says when it is out
 * of date; with Debug on, the DSN and the SES that made it follow it.
 */
const routingDownloads = (
  configContext: NonNullable<ReturnType<typeof useConfigContext>>,
  pcbDownload: (name: string, pcb: string) => DownloadObj
): DownloadObj[] => {
  const {
    results,
    debug,
    routedPcbs,
    routedExposedNames,
    routingJobs,
    autoroutingSettings,
    startAutoroute,
    cancelAutoroute,
    deleteRoutedPcb,
  } = configContext;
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
              onAutoroute: () => startAutoroute(name),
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
    if (job) {
      downloads.push({ ...pcbDownload(name, pcb), ...pendingFields(job) });
      continue;
    }
    const freshness = routedFreshness(entry, rawPcbs, settingsKey);
    const outOfDate = freshness === 'fresh' ? undefined : freshness;
    downloads.push({
      ...pcbDownload(name, pcb),
      freshness: outOfDate,
      onRefresh:
        freshness === 'stale'
          ? () => startAutoroute(entry.sourceName)
          : undefined,
      onDelete:
        freshness === 'orphaned'
          ? () => deleteRoutedPcb(routedName)
          : undefined,
    });
    if (debug) {
      for (const [extension, text, key] of [
        ['dsn', entry.dsn, `pcbDsns.${entry.sourceName}`],
        ['ses', entry.ses, `pcbSess.${entry.sourceName}`],
      ]) {
        downloads.push({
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
