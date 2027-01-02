import { fireEvent, render, screen } from '@testing-library/react';
import AutoroutingSettingsPanel from './AutoroutingSettingsPanel';
import { DEFAULT_AUTOROUTING_SETTINGS } from '../../shared/lib/jlcpcbRules';

const renderPanel = (settings = DEFAULT_AUTOROUTING_SETTINGS) => {
  const onChange = vi.fn();
  const onReset = vi.fn();
  render(
    <AutoroutingSettingsPanel
      settings={settings}
      onChange={onChange}
      onReset={onReset}
    />
  );
  return { onChange, onReset };
};

const field = (label: string) => screen.getByLabelText(label);

const type = (label: string, value: string) =>
  fireEvent.change(field(label), { target: { value } });

describe('AutoroutingSettingsPanel', () => {
  it('shows the JLCPCB defaults in millimetres and the router controls', () => {
    // Act
    renderPanel();

    // Assert
    expect(field('Track width')).toHaveValue(0.15);
    expect(field('Track width')).toHaveDisplayValue('0.15');
    expect(field('Clearance')).toHaveDisplayValue('0.20');
    expect(field('Via diameter')).toHaveDisplayValue('0.56');
    expect(field('Via drill')).toHaveDisplayValue('0.30');
    expect(field('Edge clearance')).toHaveDisplayValue('0.20');
    expect(field('Hole clearance')).toHaveDisplayValue('0.20');
    expect(field('Min neck width')).toHaveDisplayValue('0.15');
    expect(field('Min track width')).toHaveDisplayValue('0.10');
    expect(field('Min clearance')).toHaveDisplayValue('0.10');
    expect(field('Min via diameter')).toHaveDisplayValue('0.25');
    expect(field('Min via drill')).toHaveDisplayValue('0.15');
    expect(field('Max passes')).toHaveDisplayValue('200');
    expect(field('Time limit (s)')).toHaveDisplayValue('300');
    expect(field('Seed')).toHaveDisplayValue('1');
    expect(
      field('Autorouter rule options laid over the rules above')
    ).toHaveDisplayValue('');
  });

  it('keeps more than two decimals of a stored length', () => {
    // Act
    renderPanel({ ...DEFAULT_AUTOROUTING_SETTINGS, trackWidthMm: 0.127 });

    // Assert
    expect(field('Track width')).toHaveDisplayValue('0.127');
  });

  it('passes on valid settings as the user types them', () => {
    // Arrange
    const { onChange } = renderPanel();

    // Act
    type('Track width', '0.25');
    type('Max passes', '50');
    type(
      'Autorouter rule options laid over the rules above',
      '{"allowStackedVias": false}'
    );

    // Assert
    expect(onChange).toHaveBeenLastCalledWith({
      ...DEFAULT_AUTOROUTING_SETTINGS,
      trackWidthMm: 0.25,
      maxPasses: 50,
      extraRulesJson: '{"allowStackedVias": false}',
    });
  });

  it.each([
    [
      'Via drill',
      '0.56',
      'The via drill must be smaller than the via diameter.',
    ],
    [
      'Min via drill',
      '0.25',
      'The min via drill must be smaller than the min via diameter.',
    ],
    [
      'Min neck width',
      '0.2',
      'The min neck width must not be wider than the track width.',
    ],
    ['Clearance', '', 'Clearance must be a number of at least 0.001 mm.'],
    ['Clearance', '0', 'Clearance must be a number of at least 0.001 mm.'],
    ['Max passes', '2001', 'Max passes must be a whole number from 1 to 2000.'],
    [
      'Time limit (s)',
      '5',
      'Time limit (s) must be a whole number from 10 to 1800.',
    ],
    ['Seed', '1.5', 'Seed must be a whole number from 0 to 2147483647.'],
  ])(
    'shows an error for %s %j and keeps the stored settings',
    (label, value, message) => {
      // Arrange
      const { onChange } = renderPanel();

      // Act
      type(label, value);

      // Assert
      expect(field(label)).toHaveAttribute('aria-invalid', 'true');
      expect(field(label)).toHaveAccessibleDescription(message);
      expect(onChange).not.toHaveBeenCalled();
    }
  );

  it('opens the advanced rules and shows an error for rules that are not a JSON object', () => {
    // Arrange
    const { onChange } = renderPanel();
    const rules = field('Autorouter rule options laid over the rules above');
    expect(rules).not.toBeVisible();

    // Act
    fireEvent.click(screen.getByText('Advanced rules (JSON)'));
    type('Autorouter rule options laid over the rules above', '[1, 2]');

    // Assert
    expect(rules).toBeVisible();
    expect(
      screen.getByText('The advanced rules must be a JSON object.')
    ).toBeVisible();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('passes on the settings again once the user fixes an error', () => {
    // Arrange
    const { onChange } = renderPanel();
    type('Via drill', '0.6');

    // Act
    type('Via drill', '0.35');

    // Assert
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      ...DEFAULT_AUTOROUTING_SETTINGS,
      viaDrillMm: 0.35,
    });
    expect(field('Via drill')).toHaveAttribute('aria-invalid', 'false');
  });

  it('resets every field to the JLCPCB defaults', () => {
    // Arrange
    const { onReset } = renderPanel({
      ...DEFAULT_AUTOROUTING_SETTINGS,
      trackWidthMm: 0.3,
    });
    type('Seed', 'x');

    // Act
    fireEvent.click(
      screen.getByRole('button', { name: 'Reset to JLCPCB Defaults' })
    );

    // Assert
    expect(onReset).toHaveBeenCalledTimes(1);
    expect(field('Track width')).toHaveDisplayValue('0.15');
    expect(field('Seed')).toHaveDisplayValue('1');
    expect(field('Seed')).toHaveAttribute('aria-invalid', 'false');
  });
});
