import { theme } from '../../shared/theme/theme';
import { SavedConfig } from '../configurations';
import { ConfigOption } from '../../examples';
import { assetUrl } from '../../shared/platform/assetUrl';
import {
  ExampleCard,
  ExampleImage,
  ExampleName,
  ExamplesGrid,
  ExampleSvgWrapper,
  FallbackIconContainer,
} from './Welcome.styles';

type WelcomeConfigurationCardsProps = {
  latestConfigs: SavedConfig[];
  onSelectSavedConfig: (id: string) => void;
  examples: ConfigOption[];
  onSelectExample: (configValue: string) => void;
};

/** The cards of the latest saved configurations and of the examples. */
const WelcomeConfigurationCards = ({
  latestConfigs,
  onSelectSavedConfig,
  examples,
  onSelectExample,
}: WelcomeConfigurationCardsProps) => (
  <>
    {latestConfigs.length > 0 && (
      <>
        <h2
          style={{
            textAlign: 'center',
            marginBottom: '2rem',
            fontSize: theme.fontSizes.h2,
          }}
        >
          Pick up where you left
        </h2>
        <ExamplesGrid style={{ marginBottom: '3rem' }}>
          {latestConfigs.map((cfg) => (
            <ExampleCard
              key={cfg.id}
              onClick={() => {
                onSelectSavedConfig(cfg.id);
              }}
              aria-label={`Load ${cfg.name} configuration`}
              data-testid={`saved-config-${cfg.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {cfg.previewSvg ? (
                <ExampleSvgWrapper
                  dangerouslySetInnerHTML={{ __html: cfg.previewSvg }}
                />
              ) : (
                <FallbackIconContainer>
                  <span className="material-symbols-outlined">
                    keyboard_off
                  </span>
                </FallbackIconContainer>
              )}
              <ExampleName>{cfg.name}</ExampleName>
            </ExampleCard>
          ))}
        </ExamplesGrid>
      </>
    )}

    {examples.length > 0 && (
      <>
        <h2
          style={{
            textAlign: 'center',
            marginBottom: '2rem',
            fontSize: theme.fontSizes.h2,
          }}
        >
          Or start from an example
        </h2>

        <ExamplesGrid>
          {examples.map((example) => (
            <ExampleCard
              key={example.label}
              onClick={() => {
                onSelectExample(example.value);
              }}
              aria-label={`Load ${example.label} example`}
              data-testid={`example-${example.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <ExampleImage
                src={assetUrl(
                  `images/previews/${example.label.toLowerCase().replace(/[\s()]/g, '_')}.svg`
                )}
                alt={`${example.label} preview`}
              />
              <ExampleName>{example.label}</ExampleName>
            </ExampleCard>
          ))}
        </ExamplesGrid>
      </>
    )}
  </>
);

export default WelcomeConfigurationCards;
