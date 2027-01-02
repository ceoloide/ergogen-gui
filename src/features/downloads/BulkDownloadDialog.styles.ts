import styled from 'styled-components';
import { theme } from '../../shared/theme/theme';
import Button from '../../shared/ui/Button';

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

export const DialogBox = styled.div`
  background-color: ${theme.colors.backgroundLight};
  border: 1px solid ${theme.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`;

export const Title = styled.h2`
  margin: 0 0 1rem 0;
  font-size: ${theme.fontSizes.h3};
  color: ${theme.colors.text};
`;

export const SelectionActions = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`;

export const ActionButton = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.textDark};
  font-size: 11px;
  font-weight: ${theme.fontWeights.regular};
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${theme.colors.border};
    color: ${theme.colors.white};
  }
`;

export const ConfigListContainer = styled.div`
  border: 1px solid ${theme.colors.border};
  background-color: ${theme.colors.background};
  border-radius: 6px;
  padding: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
  margin-bottom: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const ConfigItemRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ConfigItemLabelText = styled.span`
  color: ${theme.colors.text};
  font-size: 13px;
  user-select: none;
`;

export const CustomCheckboxWrapper = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`;

export const HiddenCheckbox = styled.input.attrs({ type: 'checkbox' })`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`;

export const StyledCheckbox = styled.div<{ $checked: boolean }>`
  width: 16px;
  height: 16px;
  background-color: ${(props) =>
    props.$checked ? theme.colors.accent : 'transparent'};
  border: 2px solid
    ${(props) => (props.$checked ? theme.colors.accent : theme.colors.border)};
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
  flex-shrink: 0;

  &::after {
    content: '';
    display: ${(props) => (props.$checked ? 'block' : 'none')};
    width: 3px;
    height: 6px;
    border: solid ${theme.colors.white};
    border-width: 0 2px 2px 0;
    transform: rotate(45deg) translate(-0.5px, -1px);
  }

  ${CustomCheckboxWrapper}:hover & {
    border-color: ${theme.colors.accent};
  }
`;

export const SwitchWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`;

export const SwitchLabel = styled.span`
  color: ${theme.colors.text};
  font-size: ${theme.fontSizes.base};
  user-select: none;
`;

export const SwitchContainer = styled.label<{ $checked: boolean }>`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`;

export const HiddenInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;
`;

export const SwitchTrack = styled.span<{ $checked: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${(props) =>
    props.$checked ? theme.colors.accent : theme.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`;

export const SwitchThumb = styled.span<{ $checked: boolean }>`
  position: absolute;
  top: 2px;
  left: ${(props) => (props.$checked ? '18px' : '2px')};
  width: 16px;
  height: 16px;
  background-color: ${theme.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

export const WarningBox = styled.div`
  background-color: ${theme.colors.warning};
  border: 1px solid ${theme.colors.warningDark};
  border-radius: 6px;
  padding: 10px 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: ${theme.colors.warningDark};
  font-size: 13px;
  line-height: 1.4;

  .material-symbols-outlined {
    font-size: 18px;
    flex-shrink: 0;
    margin-top: 1px;
    color: ${theme.colors.warningDark};
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`;

export const ProgressWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`;

export const ProgressBarContainer = styled.div`
  background-color: ${theme.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`;

export const ProgressBarFill = styled.div`
  background-color: ${theme.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`;

export const ProgressTextContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`;

export const GeneratingLabel = styled.div`
  color: ${theme.colors.text};
  max-width: 80%;
`;

export const SingleGeneratingSpan = styled.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const ActiveConfigsList = styled.ul`
  margin: 4px 0 0 16px;
  padding: 0;
  list-style-type: disc;
  color: ${theme.colors.textDark};
  font-size: 13px;
  text-align: left;
  max-height: 80px;
  overflow-y: auto;

  li {
    margin-bottom: 2px;
  }
`;

export const ProgressRatio = styled.span`
  color: ${theme.colors.textDark};
  font-weight: ${theme.fontWeights.semiBold};
`;

export const SecondaryButton = styled(Button)`
  background-color: ${theme.colors.backgroundLighter};
  color: ${theme.colors.textDark};

  &:hover {
    background-color: ${theme.colors.buttonHover};
  }
`;

export const AbortButton = styled(SecondaryButton)`
  width: 100%;
`;
