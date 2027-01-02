import React, { useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useClickAway, useEvent, useKey } from 'react-use';
import styled from 'styled-components';
import { theme } from '../../shared/theme/theme';

/** The widest the card gets, and the margin it keeps from the viewport edges, in pixels. */
const CARD_WIDTH = 260;
const VIEWPORT_MARGIN = 8;
/** The space between the trigger and the card, in pixels. */
const CARD_GAP = 6;

type Props = {
  /** The accessible name of the trigger. */
  label: string;
  /** The Material Symbols name of the trigger's icon. */
  icon: string;
  /** The color of the icon, from the theme. */
  color: string;
  /** What the card says. */
  children: React.ReactNode;
};

/** Where the card shows, in viewport pixels: below the trigger, or above it near the bottom. */
type Placement = { left: number; top?: number; bottom?: number };

const Trigger = styled.button<{ $color: string }>`
  background: none;
  border: none;
  padding: 0;
  margin-left: 0.25rem;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  cursor: pointer;
  color: ${(props) => props.$color};

  .material-symbols-outlined {
    font-size: ${theme.fontSizes.iconMedium};
  }
`;

const Card = styled.div`
  position: fixed;
  z-index: 1100;
  width: min(${CARD_WIDTH}px, 100vw - ${2 * VIEWPORT_MARGIN}px);
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px solid ${theme.colors.border};
  background-color: ${theme.colors.backgroundLighter};
  color: ${theme.colors.text};
  font-family: ${theme.fonts.body};
  font-size: ${theme.fontSizes.bodySmall};
  line-height: 1.4;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
`;

/** The placement of the card for a trigger at `rect`, kept inside the viewport. */
const placeCard = (rect: DOMRect): Placement => {
  const width = Math.min(CARD_WIDTH, window.innerWidth - 2 * VIEWPORT_MARGIN);
  const centered = rect.left + rect.width / 2 - width / 2;
  const left = Math.max(
    VIEWPORT_MARGIN,
    Math.min(centered, window.innerWidth - width - VIEWPORT_MARGIN)
  );
  return rect.top > window.innerHeight / 2
    ? { left, bottom: window.innerHeight - rect.top + CARD_GAP }
    : { left, top: rect.bottom + CARD_GAP };
};

/**
 * An icon button that shows a short explanation in a card. A mouse shows the
 * card while it hovers the button, a tap or a click shows or hides it, and
 * focus shows it. A click elsewhere, Escape, scrolling and resizing hide it.
 * The card is rendered in `document.body`, so no scrolling panel clips it.
 */
const InfoPopover = ({ label, icon, color, children }: Props) => {
  const [placement, setPlacement] = useState<Placement | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // The pointer that pressed the trigger, and whether the card showed then.
  const pressRef = useRef<{ pointerType: string; wasOpen: boolean } | null>(
    null
  );
  const cardId = useId();
  const isOpen = placement !== null;

  const show = () => {
    if (triggerRef.current) {
      setPlacement(placeCard(triggerRef.current.getBoundingClientRect()));
    }
  };
  const hide = () => setPlacement(null);

  useClickAway(triggerRef, (event) => {
    if (cardRef.current?.contains(event.target as Node)) return;
    hide();
  });
  useKey('Escape', () => setPlacement(null));
  useEvent<Window>('scroll', isOpen ? hide : null, window, { capture: true });
  useEvent<Window>('resize', isOpen ? hide : null, window);

  const handleClick = () => {
    const press = pressRef.current;
    pressRef.current = null;
    // A mouse already showed the card when it entered the button.
    if (press?.pointerType === 'mouse') {
      show();
      return;
    }
    // Focus can show the card just before the click: a tap shows or hides
    // it by how it was when the finger touched the button.
    const wasOpen = press ? press.wasOpen : isOpen;
    if (wasOpen) hide();
    else show();
  };

  return (
    <>
      <Trigger
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        aria-describedby={cardId}
        $color={color}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') show();
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') hide();
        }}
        onPointerDown={(event) => {
          pressRef.current = {
            pointerType: event.pointerType,
            wasOpen: isOpen,
          };
        }}
        onClick={handleClick}
        onFocus={show}
        onBlur={hide}
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          {icon}
        </span>
      </Trigger>
      {createPortal(
        <Card
          ref={cardRef}
          id={cardId}
          role="tooltip"
          hidden={!isOpen}
          style={placement ?? undefined}
        >
          {children}
        </Card>,
        document.body
      )}
    </>
  );
};

export default InfoPopover;
