import { Link } from 'react-router-dom';
import styled from 'styled-components';
import Logo from '../../shared/ui/Logo';
import { theme } from '../../shared/theme/theme';

export const Overlay = styled.div<{ $isOpen: boolean; $isOpening: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  z-index: 999;
  opacity: ${(props) => (props.$isOpen ? 1 : 0)};
  transition: opacity ${(props) => (props.$isOpening ? '0.2s' : '0.1s')}
    ease-in-out;
  pointer-events: ${(props) => (props.$isOpen ? 'auto' : 'none')};
`;

export const Panel = styled.div<{
  $isOpen: boolean;
  $isOpening: boolean;
  $width: number;
}>`
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: ${(props) => props.$width}px;
  max-width: min(600px, 90vw);
  background-color: ${theme.colors.backgroundLight};
  border-right: 1px solid ${theme.colors.border};
  box-shadow: ${(props) =>
    props.$isOpen ? '4px 0 20px rgba(0, 0, 0, 0.5)' : 'none'};
  z-index: 1000;
  display: flex;
  flex-direction: column;
  transform: translateX(${(props) => (props.$isOpen ? '0' : '-100%')});
  transition:
    transform ${(props) => (props.$isOpening ? '0.2s' : '0.1s')} ease-in-out,
    box-shadow ${(props) => (props.$isOpening ? '0.2s' : '0.1s')} ease-in-out;

  @media (max-width: 639px) {
    width: 100%;
    max-width: 100%;
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`;

export const LogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`;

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

export const AppName = styled.div`
  font-size: ${theme.fontSizes.base};
  font-weight: ${theme.fontWeights.semiBold};
  color: ${theme.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`;

export const CloseButton = styled.button`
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
  flex-shrink: 0;

  .material-symbols-outlined {
    font-size: ${theme.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${theme.colors.buttonHover};
    color: ${theme.colors.text};
  }
`;

export const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`;

export const ActionBar = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`;

export const NewConfigButton = styled.button`
  flex: 1;
  background-color: ${theme.colors.accent};
  color: ${theme.colors.white};
  border: none;
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${theme.fontSizes.bodySmall};
  font-weight: ${theme.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${theme.colors.accentDark};
  }
`;

export const DownloadAllButton = styled.button`
  flex: 1;
  background-color: transparent;
  color: ${theme.colors.white};
  border: 1px solid ${theme.colors.border};
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${theme.fontSizes.bodySmall};
  font-weight: ${theme.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${theme.colors.buttonHover};
  }
`;

export const SearchWrapper = styled.div`
  position: relative;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  flex-shrink: 0;

  .search-icon {
    position: absolute;
    left: 8px;
    color: ${theme.colors.textDark};
    pointer-events: none;
    font-size: 18px;
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  background-color: ${theme.colors.backgroundLighter};
  border: 1px solid ${theme.colors.border};
  border-radius: 6px;
  height: 36px;
  padding: 0 34px;
  color: ${theme.colors.white};
  font-size: ${theme.fontSizes.bodySmall};

  &:focus {
    outline: none;
    border-color: ${theme.colors.accent};
  }
`;

export const ClearSearchButton = styled.button`
  position: absolute;
  right: 8px;
  background: none;
  border: none;
  color: ${theme.colors.textDark};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;

  .material-symbols-outlined {
    font-size: 16px;
  }

  &:hover {
    color: ${theme.colors.white};
  }
`;

export const ConfigListHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: ${theme.fontSizes.bodySmall};
  color: ${theme.colors.textDark};
  font-weight: ${theme.fontWeights.semiBold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;
`;

export const Badge = styled.span`
  background-color: ${theme.colors.border};
  color: ${theme.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${theme.fontWeights.semiBold};
`;

export const ConfigList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`;

export const ConfigItem = styled.div<{ $isActive: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 6px;
  background-color: transparent;
  border: 1px solid
    ${(props) => (props.$isActive ? theme.colors.accent : 'transparent')};
  padding: 2px 6px;
  height: 38px;
  min-width: 0;
  flex-shrink: 0;

  &:hover {
    background-color: ${theme.colors.buttonHover};

    /* Show action buttons on hover */
    .item-actions-hover {
      opacity: 1;
    }
  }
`;

export const ConfigNameButton = styled.button<{ $isActive: boolean }>`
  flex: 1;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${(props) =>
    props.$isActive ? theme.colors.white : theme.colors.textDark};
  font-weight: ${(props) =>
    props.$isActive ? theme.fontWeights.semiBold : theme.fontWeights.regular};
  font-size: ${theme.fontSizes.bodySmall};
  text-align: left;
  cursor: pointer;
  min-width: 0;
  padding: 0;
  height: 100%;

  .material-symbols-outlined {
    font-size: 18px;
    color: ${(props) =>
      props.$isActive ? theme.colors.accent : theme.colors.textDark};
  }

  .config-title-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    color: ${theme.colors.white};
  }
`;

export const ItemActions = styled.div.attrs({
  className: 'item-actions-hover',
})<{
  $isActive?: boolean;
}>`
  display: flex;
  gap: 4px;
  opacity: ${(props) => (props.$isActive ? 1 : 0)};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`;

export const ActionIconBtn = styled.button`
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
    font-size: 16px;
  }

  &:hover {
    background-color: ${theme.colors.border};
    color: ${theme.colors.white};
  }
`;

export const RenameForm = styled.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`;

export const RenameInput = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  height: 100%;
  padding: 0;
  color: ${theme.colors.white};
  font-size: ${theme.fontSizes.bodySmall};
  font-weight: ${theme.fontWeights.semiBold};

  &:focus {
    outline: none;
  }
`;

export const RenameActionBtn = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.textDark};
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;

  .material-symbols-outlined {
    font-size: 18px;
  }

  &:hover {
    color: ${theme.colors.white};
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  color: ${theme.colors.textDark};
  font-size: ${theme.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`;

export const Footer = styled.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`;

export const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`;

export const OutlineButton = styled.button`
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

export const ResizeHandle = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 4px;
  height: 100%;
  cursor: col-resize;
  z-index: 1001;
  background-color: transparent;
  transition: background-color 0.15s ease-in-out;

  &:hover {
    background-color: ${theme.colors.accent};
  }

  @media (max-width: 639px) {
    display: none;
  }
`;
