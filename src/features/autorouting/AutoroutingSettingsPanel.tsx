import { useId, useState } from 'react';
import styled from 'styled-components';
import { theme } from '../../shared/theme/theme';
import { SettingsCard } from '../../shared/ui/SettingsLayout';
import {
  DEFAULT_AUTOROUTING_SETTINGS,
  parseExtraRulesJson,
  type AutoroutingSettings,
} from '../../shared/lib/jlcpcbRules';

type Props = {
  settings: AutoroutingSettings;
  /** Receives the settings each time the user leaves them all valid. */
  onChange: (settings: AutoroutingSettings) => void;
  onReset: () => void;
};

type NumberKey = Exclude<keyof AutoroutingSettings, 'extraRulesJson'>;

/** The text of each field as the user typed it. */
type Draft = Record<keyof AutoroutingSettings, string>;

type Errors = Partial<Record<keyof AutoroutingSettings, string>>;

const LENGTH_FIELDS: { key: NumberKey; label: string }[] = [
  { key: 'trackWidthMm', label: 'Track width' },
  { key: 'clearanceMm', label: 'Clearance' },
  { key: 'viaDiameterMm', label: 'Via diameter' },
  { key: 'viaDrillMm', label: 'Via drill' },
  { key: 'edgeClearanceMm', label: 'Edge clearance' },
  { key: 'holeClearanceMm', label: 'Hole clearance' },
  { key: 'minNeckWidthMm', label: 'Min neck width' },
  { key: 'minTrackWidthMm', label: 'Min track width' },
  { key: 'minClearanceMm', label: 'Min clearance' },
  { key: 'minViaDiameterMm', label: 'Min via diameter' },
  { key: 'minViaDrillMm', label: 'Min via drill' },
];

const CONTROL_FIELDS: {
  key: NumberKey;
  label: string;
  min: number;
  max: number;
}[] = [
  { key: 'maxPasses', label: 'Max passes', min: 1, max: 2000 },
  { key: 'timeLimitSeconds', label: 'Time limit (s)', min: 10, max: 1800 },
  { key: 'seed', label: 'Seed', min: 0, max: 2147483647 },
];

/** A length as the panel shows it: two decimals, or more if it has more. */
const formatLength = (mm: number): string => {
  const fixed = mm.toFixed(2);
  return Number(fixed) === mm ? fixed : String(mm);
};

const toDraft = (settings: AutoroutingSettings): Draft => ({
  ...(Object.fromEntries(
    LENGTH_FIELDS.map(({ key }) => [key, formatLength(settings[key])])
  ) as Record<NumberKey, string>),
  ...(Object.fromEntries(
    CONTROL_FIELDS.map(({ key }) => [key, String(settings[key])])
  ) as Record<NumberKey, string>),
  extraRulesJson: settings.extraRulesJson,
});

const parseNumber = (text: string): number =>
  text.trim() === '' ? Number.NaN : Number(text);

/** Millimetres in whole micrometres, as the router counts them. */
const micrometres = (mm: number): number => Math.round(mm * 1000);

/**
 * The settings of the draft, or the errors that keep it from being settings.
 * The rules match the ones that sanitizeAutoroutingSettings enforces, so the
 * stored settings are what the user typed.
 */
const readDraft = (
  draft: Draft
): { settings?: AutoroutingSettings; errors: Errors } => {
  const errors: Errors = {};
  const values: Partial<Record<NumberKey, number>> = {};
  for (const { key, label } of LENGTH_FIELDS) {
    const mm = parseNumber(draft[key]);
    if (Number.isFinite(mm) && micrometres(mm) >= 1) values[key] = mm;
    else errors[key] = `${label} must be a number of at least 0.001 mm.`;
  }
  for (const { key, label, min, max } of CONTROL_FIELDS) {
    const value = parseNumber(draft[key]);
    if (Number.isInteger(value) && value >= min && value <= max) {
      values[key] = value;
    } else {
      errors[key] = `${label} must be a whole number from ${min} to ${max}.`;
    }
  }
  const { viaDrillMm, viaDiameterMm, minViaDrillMm, minViaDiameterMm } = values;
  if (
    viaDrillMm !== undefined &&
    viaDiameterMm !== undefined &&
    micrometres(viaDrillMm) >= micrometres(viaDiameterMm)
  ) {
    errors.viaDrillMm = 'The via drill must be smaller than the via diameter.';
  }
  if (
    minViaDrillMm !== undefined &&
    minViaDiameterMm !== undefined &&
    micrometres(minViaDrillMm) >= micrometres(minViaDiameterMm)
  ) {
    errors.minViaDrillMm =
      'The min via drill must be smaller than the min via diameter.';
  }
  const { minNeckWidthMm, trackWidthMm } = values;
  if (
    minNeckWidthMm !== undefined &&
    trackWidthMm !== undefined &&
    minNeckWidthMm > trackWidthMm
  ) {
    errors.minNeckWidthMm =
      'The min neck width must not be wider than the track width.';
  }
  const extraRulesError = parseExtraRulesJson(draft.extraRulesJson).error;
  if (extraRulesError !== undefined) errors.extraRulesJson = extraRulesError;

  if (Object.keys(errors).length > 0) return { errors };
  return {
    settings: {
      ...(values as Record<NumberKey, number>),
      extraRulesJson: draft.extraRulesJson,
    },
    errors,
  };
};

const Description = styled.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${theme.colors.textDarker};
  font-size: ${theme.fontSizes.sm};
  line-height: 1.4;
`;

const SectionTitle = styled.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${theme.colors.text};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.semiBold};
`;

const Fields = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`;

const FieldLabel = styled.label`
  color: ${theme.colors.textDark};
  font-size: ${theme.fontSizes.sm};
`;

const fieldStyle = `
  box-sizing: border-box;
  width: 100%;
  padding: 0.35rem 0.5rem;
  border-radius: 4px;
  border: 1px solid ${theme.colors.border};
  background-color: ${theme.colors.background};
  color: ${theme.colors.text};
  font-size: ${theme.fontSizes.bodySmall};

  &[aria-invalid='true'] {
    border-color: ${theme.colors.error};
  }
`;

const NumberInput = styled.input`
  ${fieldStyle}
`;

const RulesTextArea = styled.textarea`
  ${fieldStyle}
  min-height: 6rem;
  font-family: ${theme.fonts.code};
  resize: vertical;
`;

const FieldError = styled.span`
  color: ${theme.colors.error};
  font-size: ${theme.fontSizes.sm};
`;

const Advanced = styled.details`
  padding: 0.75rem 1rem 0;
  color: ${theme.colors.textDark};
  font-size: ${theme.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${theme.colors.text};
    font-weight: ${theme.fontWeights.semiBold};
  }

  ${Field} {
    margin-top: 0.5rem;
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`;

const ResetButton = styled.button`
  background-color: ${theme.colors.backgroundLighter};
  border: 1px solid ${theme.colors.border};
  border-radius: 6px;
  color: ${theme.colors.text};
  cursor: pointer;
  font-size: ${theme.fontSizes.sm};
  padding: ${theme.buttonSizes.small.padding};

  &:hover {
    background-color: ${theme.colors.buttonHover};
  }
`;

/**
 * The autorouting settings: the JLCPCB rules in millimetres, the router's
 * controls and an optional JSON overlay of the autorouter's rules. A value
 * that is not valid shows an error and leaves the stored settings as they
 * were. The panel is the only editor of the settings, so it reads `settings`
 * once, when it mounts, and keeps what the user types from then on.
 */
const AutoroutingSettingsPanel = ({ settings, onChange, onReset }: Props) => {
  const [draft, setDraft] = useState<Draft>(() => toDraft(settings));
  const idPrefix = useId();
  const { errors } = readDraft(draft);

  const update = (key: keyof AutoroutingSettings, text: string) => {
    const next = { ...draft, [key]: text };
    setDraft(next);
    const read = readDraft(next);
    if (read.settings) onChange(read.settings);
  };

  const reset = () => {
    setDraft(toDraft(DEFAULT_AUTOROUTING_SETTINGS));
    onReset();
  };

  const renderField = (
    key: NumberKey,
    label: string,
    limits: { min: number; max?: number; step: number }
  ) => {
    const id = `${idPrefix}-${key}`;
    const errorId = `${id}-error`;
    return (
      <Field key={key}>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <NumberInput
          id={id}
          type="number"
          inputMode="decimal"
          min={limits.min}
          max={limits.max}
          step={limits.step}
          value={draft[key]}
          aria-invalid={errors[key] !== undefined}
          aria-describedby={errors[key] ? errorId : undefined}
          onChange={(event) => update(key, event.target.value)}
        />
        {errors[key] && <FieldError id={errorId}>{errors[key]}</FieldError>}
      </Field>
    );
  };

  const rulesId = `${idPrefix}-extraRulesJson`;
  return (
    <SettingsCard>
      <Description>
        The rules of the routed tracks and vias. The defaults are the two-layer
        capabilities of JLCPCB.
      </Description>
      <SectionTitle>Rules (mm)</SectionTitle>
      <Fields>
        {LENGTH_FIELDS.map(({ key, label }) =>
          renderField(key, label, { min: 0.001, step: 0.01 })
        )}
      </Fields>
      <SectionTitle>Router</SectionTitle>
      <Fields>
        {CONTROL_FIELDS.map(({ key, label, min, max }) =>
          renderField(key, label, { min, max, step: 1 })
        )}
      </Fields>
      <Advanced>
        <summary>Advanced rules (JSON)</summary>
        <Field>
          <FieldLabel htmlFor={rulesId}>
            Autorouter rule options laid over the rules above
          </FieldLabel>
          <RulesTextArea
            id={rulesId}
            value={draft.extraRulesJson}
            placeholder='{"allowStackedVias": false}'
            spellCheck={false}
            aria-invalid={errors.extraRulesJson !== undefined}
            aria-describedby={
              errors.extraRulesJson ? `${rulesId}-error` : undefined
            }
            onChange={(event) => update('extraRulesJson', event.target.value)}
          />
          {errors.extraRulesJson && (
            <FieldError id={`${rulesId}-error`}>
              {errors.extraRulesJson}
            </FieldError>
          )}
        </Field>
      </Advanced>
      <Actions>
        <ResetButton type="button" onClick={reset}>
          Reset to JLCPCB Defaults
        </ResetButton>
      </Actions>
    </SettingsCard>
  );
};

export default AutoroutingSettingsPanel;
