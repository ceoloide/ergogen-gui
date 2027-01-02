import { act, fireEvent, render, screen } from '@testing-library/react';
import InfoPopover from './InfoPopover';
import { theme } from '../../shared/theme/theme';

const renderPopover = () =>
  render(
    <InfoPopover
      label="Why board.kicad_pcb is stale"
      icon="warning"
      color={theme.colors.warningIcon}
    >
      The board changed since it was routed.
    </InfoPopover>
  );

const trigger = () =>
  screen.getByRole('button', { name: 'Why board.kicad_pcb is stale' });

describe('InfoPopover', () => {
  it('describes the trigger with the card, which stays hidden until asked', () => {
    // Act
    renderPopover();

    // Assert
    expect(trigger()).toHaveAttribute('type', 'button');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(trigger()).toHaveAccessibleDescription(
      'The board changed since it was routed.'
    );
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('shows and hides the card on a tap', () => {
    // Arrange
    renderPopover();

    // Act
    fireEvent.pointerDown(trigger(), { pointerType: 'touch' });
    fireEvent.click(trigger());
    const shownAfterFirstTap = screen.queryByRole('tooltip');
    fireEvent.pointerDown(trigger(), { pointerType: 'touch' });
    fireEvent.click(trigger());

    // Assert
    expect(shownAfterFirstTap).toHaveTextContent(
      'The board changed since it was routed.'
    );
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps the card of a tap that focused the trigger first', () => {
    // Arrange
    renderPopover();

    // Act
    fireEvent.pointerDown(trigger(), { pointerType: 'touch' });
    fireEvent.focus(trigger());
    fireEvent.click(trigger());

    // Assert
    expect(screen.getByRole('tooltip')).toBeVisible();
  });

  it('shows the card while a mouse hovers the trigger, and keeps it on a click', () => {
    // Arrange
    renderPopover();

    // Act
    fireEvent.pointerEnter(trigger(), { pointerType: 'mouse' });
    const shownOnHover = screen.queryByRole('tooltip');
    fireEvent.pointerDown(trigger(), { pointerType: 'mouse' });
    fireEvent.click(trigger());
    const shownAfterClick = screen.queryByRole('tooltip');
    fireEvent.pointerLeave(trigger(), { pointerType: 'mouse' });

    // Assert
    expect(shownOnHover).toBeInTheDocument();
    expect(shownAfterClick).toBeInTheDocument();
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('ignores a touch that enters the trigger, so a tap does not show and hide the card at once', () => {
    // Arrange
    renderPopover();

    // Act
    fireEvent.pointerEnter(trigger(), { pointerType: 'touch' });

    // Assert
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('shows the card on focus and hides it on blur', () => {
    // Arrange
    renderPopover();

    // Act
    act(() => trigger().focus());
    const shownOnFocus = screen.queryByRole('tooltip');
    act(() => trigger().blur());

    // Assert
    expect(shownOnFocus).toBeInTheDocument();
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it.each([
    ['Escape', () => fireEvent.keyDown(window, { key: 'Escape' })],
    ['a click elsewhere', () => fireEvent.mouseDown(document.body)],
    ['scrolling', () => fireEvent.scroll(window)],
    ['resizing', () => fireEvent(window, new Event('resize'))],
  ])('hides the card on %s', (_name, act) => {
    // Arrange
    renderPopover();
    fireEvent.click(trigger());

    // Act
    act();

    // Assert
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('keeps the card on a click inside it', () => {
    // Arrange
    renderPopover();
    fireEvent.click(trigger());

    // Act
    fireEvent.mouseDown(screen.getByRole('tooltip'));

    // Assert
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  it('renders the card in the document body, inside the viewport', () => {
    // Arrange
    const { container } = renderPopover();

    // Act
    fireEvent.click(trigger());

    // Assert
    const card = screen.getByRole('tooltip');
    expect(container).not.toContainElement(card);
    expect(card.parentElement).toBe(document.body);
    expect(parseFloat(card.style.left)).toBeGreaterThanOrEqual(8);
  });
});
