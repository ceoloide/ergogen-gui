import { Link } from 'react-router-dom';
import styled from 'styled-components';
import Logo from '../shared/ui/Logo';
import { theme } from '../shared/theme/theme';

/**
 * A styled container for the entire header.
 */
export const HeaderContainer = styled.header`
  width: 100%;
  height: 3em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  background-color: ${theme.colors.background};
  flex-shrink: 0;
  position: relative;
  z-index: 100;
  border-bottom: 1px solid ${theme.colors.border};

  @media (max-width: 639px) {
    padding: 0 0.5rem;
    border-bottom: none;
  }
`;

/**
 * A styled container for the left section of the header.
 */
export const LeftContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`;

/**
 * A styled container for the right section of the header.
 */
export const RightContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

/**
 * A styled container for the Ergogen logo and name.
 */
export const ErgogenLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

/**
 * A styled div for the application name.
 */
export const AppName = styled.div`
  font-size: ${theme.fontSizes.base};
  font-weight: ${theme.fontWeights.semiBold};
  color: ${theme.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`;

/**
 * A styled button with an outline style, typically for icons.
 */
export const OutlineIconButton = styled.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${theme.colors.border};
  border-radius: 6px;
  color: ${theme.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${theme.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${theme.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${theme.colors.buttonHover};
  }
`;

/**
 * A styled button for toggling the side navigation panel.
 */
export const SideNavButton = styled(OutlineIconButton)`
  flex-shrink: 0;
`;

export const AccentIconButton = styled(OutlineIconButton)`
  background-color: ${theme.colors.accent};
  border-color: ${theme.colors.accent};

  &:hover {
    background-color: ${theme.colors.accentDark};
    border-color: ${theme.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`;

export const NewButtonText = styled.span`
  @media (max-width: 510px) {
    display: none;
  }
`;

export const ArchiveIconButton = styled(OutlineIconButton)`
  @media (max-width: 475px) {
    display: none;
  }
`;

/**
 * A styled link around the logo that leads to the home page.
 */
export const LogoButton = styled(Link)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`;

export const LogoImage = styled(Logo)`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`;

export const ActiveConfigNameSection = styled.div<{ $isEditing?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  overflow: hidden;
  height: 34px;
  border-radius: 6px;
  padding: 0 8px;
  transition:
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out;
  cursor: ${(props) => (props.$isEditing ? 'default' : 'pointer')};
  border: 1px solid
    ${(props) => (props.$isEditing ? theme.colors.accent : 'transparent')};
  background-color: ${(props) =>
    props.$isEditing ? theme.colors.backgroundLight : 'transparent'};
  width: 220px;
  box-sizing: border-box;

  &:hover {
    background-color: ${(props) =>
      props.$isEditing
        ? theme.colors.backgroundLight
        : theme.colors.buttonHover};
    .header-actions-hover {
      opacity: 1;
    }
  }

  @media (max-width: 767px) {
    width: 160px;
    border-color: ${(props) =>
      props.$isEditing ? theme.colors.accent : theme.colors.border};
  }
`;

export const HeaderItemActions = styled.div`
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.15s ease-in-out;
  margin-left: 4px;

  &.header-actions-always-visible {
    opacity: 1;
  }

  @media (max-width: 1023px) {
    opacity: 1;
  }
`;

export const HeaderActionIconBtn = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.textDark};
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;

  .material-symbols-outlined {
    font-size: 16px !important;
  }

  &:hover {
    background-color: ${theme.colors.buttonHover};
    color: ${theme.colors.white};
  }
`;

export const HeaderActionSecondaryBtn = styled(HeaderActionIconBtn)`
  @media (max-width: 767px) {
    display: none;
  }
`;

export const ConfigDivider = styled.span`
  color: ${theme.colors.textDark};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`;

export const ConfigNameText = styled.span`
  font-size: ${theme.fontSizes.bodySmall};
  font-weight: ${theme.fontWeights.semiBold};
  color: ${theme.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`;

export const ConfigNameInput = styled.input`
  background: transparent;
  border: none;
  color: ${theme.colors.white};
  font-size: ${theme.fontSizes.bodySmall};
  font-weight: ${theme.fontWeights.semiBold};
  padding: 0;
  flex: 1;
  outline: none;
  height: 100%;
  min-width: 0;
`;

export const SharedLinkIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.colors.accent};
  color: ${theme.colors.white};
  padding: 4px;
  border-radius: 4px;
  flex-shrink: 0;
  user-select: none;

  .material-symbols-outlined {
    font-size: 16px !important;
  }
`;
