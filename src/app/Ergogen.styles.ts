import { memo } from 'react';
import styled from 'styled-components';

import OutlineIconButton from '../shared/ui/OutlineIconButton';
import { ConfigEditor } from '../features/editor';
import { FilePreview } from '../features/preview';
import { theme } from '../shared/theme/theme';

// Shortcut key sub-label styled component
export const ShortcutKey = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${theme.colors.accentSecondary};
  border-radius: 6px;
  padding: 0 0.5em;
  margin-left: 1em;
  font-family: ${theme.fonts.body};
  font-size: ${theme.fontSizes.bodySmall};
  height: 1.7em;
  min-width: 2.2em;
  color: ${theme.colors.white};
  box-sizing: border-box;
  user-select: none;
`;

/**
 * A container for a sub-header, designed to be displayed on smaller screens.
 */
export const SubHeaderContainer = styled.div`
  width: 100%;
  height: 3em;
  display: none;
  align-items: center;
  border-bottom: 1px solid ${theme.colors.border};
  flex-direction: row;
  gap: 10px;
  padding: 0 1rem;
  flex-shrink: 0;

  @media (max-width: 639px) {
    display: flex;
    padding: 0 0.5rem;
  }
`;

/**
 * A spacer component that grows to fill available space in a flex container.
 */
export const Spacer = styled.div`
  flex-grow: 1;
`;

export const SubHeaderResponsiveIconButton = styled(OutlineIconButton)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`;

/**
 * A styled button with a green background, used for primary actions on mobile.
 */
export const GenerateIconButton = styled.button`
  background-color: ${theme.colors.accentSecondary};
  transition: background-color 0.15s ease-in-out;
  border: none;
  border-radius: 6px;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  height: 34px;
  font-family: ${theme.fonts.body};
  padding: 8px 12px !important;

  .material-symbols-outlined {
    font-size: ${theme.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${theme.colors.accentDark};
  }
`;

/**
 * A container for editor components, ensuring it fills available space.
 */
export const EditorContainer = styled.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`;

/**
 * A container for action buttons, hidden on smaller screens.
 */
export const ButtonContainer = styled.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`;

/**
 * The main wrapper for the entire Ergogen application UI.
 */
export const ErgogenWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`;

/**
 * A styled version of the FilePreview component.
 */
export const StyledFilePreview = styled(FilePreview)`
  height: 100%;
`;

export const ScrollablePanelContainer = styled.div`
  height: 100%;
  overflow-y: auto;
`;

/**
 * A styled version of the ConfigEditor component. The memo keeps the editor
 * from rendering again when a panel beside it opens or closes.
 */
export const StyledConfigEditor = memo(styled(ConfigEditor)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`);

export const OptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`;

export const SettingsPaneContainer = styled.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`;

export const OptionHint = styled.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${theme.colors.textDarker};
  font-size: ${theme.fontSizes.sm};
  line-height: 1.4;
`;

export const MobileEditorHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`;

export const MobileCloseButton = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.textDark};
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition:
    background-color 0.15s ease-in-out,
    color 0.15s ease-in-out;

  .material-symbols-outlined {
    font-size: ${theme.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${theme.colors.buttonHover};
    color: ${theme.colors.text};
  }

  @media (min-width: 640px) {
    display: none;
  }
`;

/**
 * A container for the right pane that takes remaining space.
 */
export const RightPane = styled.div<{ $fullWidth?: boolean }>`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${(props) => (props.$fullWidth ? '100%' : 'auto')};
  }
`;

/**
 * A container for nested right pane content.
 */
export const NestedRightPane = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`;

/**
 * A flex container that allows its children to wrap and grow.
 */
export const FlexContainer = styled.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`;
