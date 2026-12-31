import { setAutorouting } from './hooks/workspaceActions';
import { useSetting } from './settings/useSetting';
import GenOption from './atoms/GenOption';
import OfflineOption from './atoms/OfflineOption';
import { SettingsCard, SettingsGroupTitle } from './atoms/SettingsLayout';
import AutoroutingSettingsPanel from './molecules/AutoroutingSettingsPanel';
import { DEFAULT_AUTOROUTING_SETTINGS } from './utils/jlcpcbRules';
import type { PwaState } from './App';
import { OptionContainer, OptionHint } from './Ergogen.styles';

type ErgogenSettingsProps = {
  pwaState: PwaState | undefined;
};

/** The options of the settings panel, above the custom libraries. */
const ErgogenSettings = ({ pwaState }: ErgogenSettingsProps) => {
  const [debug, setDebug] = useSetting('debug');
  const [autoGen, setAutoGen] = useSetting('autoGen');
  const [autoGen3D, setAutoGen3D] = useSetting('autoGen3D');
  const [kicanvasPreview, setKicanvasPreview] = useSetting('kicanvasPreview');
  const [stlPreview, setStlPreview] = useSetting('stlPreview');
  const [autorouting] = useSetting('autorouting');
  const [autoroutingSettings, setAutoroutingSettings] = useSetting(
    'autoroutingSettings'
  );
  const [sendUsageMetrics, setSendUsageMetrics] =
    useSetting('sendUsageMetrics');
  // Without a build-time GA4 tag ID, analytics never loads, so the Privacy
  // switch would only suggest collection that cannot happen.
  const hasAnalyticsTagId = Boolean(import.meta.env.VITE_GTAG_ID);

  return (
    <OptionContainer>
      <SettingsGroupTitle>General</SettingsGroupTitle>
      <SettingsCard>
        <GenOption
          optionId={'autogen'}
          label={'Auto-generate'}
          description={
            'Automatically generate new outputs and update previews on changes.'
          }
          setSelected={setAutoGen}
          checked={autoGen}
          aria-label="Enable auto-generate"
        />
        <GenOption
          optionId={'autogen3d'}
          label={'Auto-generate PCB & 3D'}
          description={
            'Build 3D models and PCB files during generation (can be slow).'
          }
          setSelected={setAutoGen3D}
          checked={autoGen3D}
          aria-label="Enable auto-generate PCB and 3D (slow)"
        />
        <GenOption
          optionId={'debug'}
          label={'Debug'}
          description={'Include debug files in the outputs.'}
          setSelected={setDebug}
          checked={debug}
          aria-label="Enable debug mode"
        />
      </SettingsCard>

      <SettingsGroupTitle>Previews (Experimental)</SettingsGroupTitle>
      <SettingsCard>
        <GenOption
          optionId={'kicanvasPreview'}
          label={'KiCad Preview'}
          description={'Render interactive PCB layouts using KiCanvas.'}
          setSelected={setKicanvasPreview}
          checked={kicanvasPreview}
          aria-label="Enable KiCad preview (experimental)"
        />
        <GenOption
          optionId={'stlPreview'}
          label={'STL Preview'}
          description={'Render 3D preview of generated cases.'}
          setSelected={setStlPreview}
          checked={stlPreview}
          aria-label="Enable STL preview (experimental)"
        />
      </SettingsCard>

      <SettingsGroupTitle>Experimental</SettingsGroupTitle>
      <SettingsCard>
        <GenOption
          optionId={'autorouting'}
          label={'Autorouting'}
          description={
            'Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.'
          }
          setSelected={setAutorouting}
          checked={autorouting}
          aria-label="Enable autorouting (experimental)"
        />
        {autorouting && !autoGen3D && (
          <OptionHint>
            With Auto-generate PCB &amp; 3D off, PCBs to route come only from
            Generate.
          </OptionHint>
        )}
      </SettingsCard>
      {autorouting && (
        <AutoroutingSettingsPanel
          settings={autoroutingSettings}
          onChange={setAutoroutingSettings}
          onReset={() => setAutoroutingSettings(DEFAULT_AUTOROUTING_SETTINGS)}
        />
      )}

      <SettingsGroupTitle>Privacy</SettingsGroupTitle>
      <SettingsCard>
        <GenOption
          optionId={'sendUsageMetrics'}
          label={'Send Usage Metrics'}
          description={
            hasAnalyticsTagId
              ? 'Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.'
              : 'Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.'
          }
          setSelected={setSendUsageMetrics}
          checked={hasAnalyticsTagId && sendUsageMetrics}
          disabled={!hasAnalyticsTagId}
          aria-label="Send usage metrics"
        />
      </SettingsCard>

      {pwaState && (
        <>
          <SettingsGroupTitle>Offline</SettingsGroupTitle>
          <SettingsCard>
            <OfflineOption
              isAvailable={pwaState.isAvailable}
              isInstalled={pwaState.isInstalled}
              isInstalling={pwaState.isInstalling}
              onInstall={pwaState.onInstall}
            />
          </SettingsCard>
        </>
      )}
    </OptionContainer>
  );
};

export default ErgogenSettings;
