import React, { useRef } from 'react';
import { RepositoryProvider } from '../utils/repositoryUrl';
import GithubIcon from '../atoms/GithubIcon';
import CodebergIcon from '../atoms/CodebergIcon';
import ForgejoIcon from '../atoms/ForgejoIcon';
import {
  CustomDropdownContainer,
  DropdownDivider,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  LoadButton,
  OptionBox,
  RepoInputContainer,
  Spinner,
  UnifiedInput,
  UnifiedInputGroup,
} from './Welcome.styles';

/** The providers of the menu `Repository provider source`, in its order. */
const providerOptions: {
  value: RepositoryProvider;
  name: string;
  Icon: React.ComponentType;
}[] = [
  { value: 'github', name: 'GitHub', Icon: GithubIcon },
  { value: 'codeberg', name: 'Codeberg', Icon: CodebergIcon },
  { value: 'forgejo', name: 'Forgejo', Icon: ForgejoIcon },
];

/**
 * A ref that focuses its element when the element mounts. It stays outside the
 * component because React calls a ref again when its identity changes.
 */
const focusOnMount = (element: HTMLElement | null) => element?.focus();

type WelcomeRepositoryOptionProps = {
  provider: RepositoryProvider;
  onProviderChange: (provider: RepositoryProvider) => void;
  repoInput: string;
  onRepoInputChange: (repoInput: string) => void;
  /** The container of the menu. The page closes the menu on a click outside. */
  dropdownRef: React.RefObject<HTMLDivElement | null>;
  isDropdownOpen: boolean;
  onDropdownOpenChange: (isOpen: boolean) => void;
  isLoading: boolean;
  isRepoLoading: boolean;
  onLoad: () => void;
};

/** The option `From Repo` of the Welcome page. */
const WelcomeRepositoryOption = ({
  provider,
  onProviderChange,
  repoInput,
  onRepoInputChange,
  dropdownRef,
  isDropdownOpen,
  onDropdownOpenChange,
  isLoading,
  isRepoLoading,
  onLoad,
}: WelcomeRepositoryOptionProps) => {
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const { name: selectedProviderName, Icon: SelectedProviderIcon } =
    providerOptions.find(({ value }) => value === provider)!;

  const closeDropdown = () => {
    dropdownTriggerRef.current?.focus();
    onDropdownOpenChange(false);
  };

  const chooseProvider = (value: RepositoryProvider) => {
    onProviderChange(value);
    closeDropdown();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      onDropdownOpenChange(true);
    }
  };

  const handleOptionKeyDown = (
    e: React.KeyboardEvent<HTMLElement>,
    value: RepositoryProvider
  ) => {
    // The browser then moves the focus from the trigger to the next control.
    if (e.key === 'Tab') {
      closeDropdown();
      return;
    }
    const { previousElementSibling, nextElementSibling } = e.currentTarget;
    switch (e.key) {
      case 'ArrowDown':
        (nextElementSibling as HTMLElement | null)?.focus();
        break;
      case 'ArrowUp':
        (previousElementSibling as HTMLElement | null)?.focus();
        break;
      case 'Enter':
      case ' ':
        chooseProvider(value);
        break;
      case 'Escape':
        closeDropdown();
        break;
      default:
        return;
    }
    // Keeps the page from scrolling, and the key from pressing the trigger,
    // which now has the focus.
    e.preventDefault();
  };

  const handleRepoInputChange = (val: string) => {
    onRepoInputChange(val);
    if (val.includes('github.com/')) {
      onProviderChange('github');
    } else if (val.includes('codeberg.org/')) {
      onProviderChange('codeberg');
    } else if (val.startsWith('http://') || val.startsWith('https://')) {
      onProviderChange('forgejo');
    } else if (
      val.includes('/') &&
      !val.includes('github.com/') &&
      !val.includes('codeberg.org/') &&
      val.split('/')[0]?.includes('.')
    ) {
      onProviderChange('forgejo');
    }
  };

  return (
    <OptionBox>
      <h2>From Repo</h2>
      <p>
        Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg,
        Forgejo), or simply a repository name like &quot;user/repo&quot;.
      </p>
      <RepoInputContainer>
        <UnifiedInputGroup>
          <CustomDropdownContainer ref={dropdownRef}>
            <DropdownTrigger
              ref={dropdownTriggerRef}
              type="button"
              onClick={() => onDropdownOpenChange(!isDropdownOpen)}
              onKeyDown={handleTriggerKeyDown}
              disabled={isLoading}
              aria-label={`Repository provider source: ${selectedProviderName}`}
              aria-haspopup="listbox"
              aria-expanded={isDropdownOpen}
            >
              <SelectedProviderIcon />
              <span className="material-symbols-outlined">arrow_drop_down</span>
            </DropdownTrigger>
            {isDropdownOpen && (
              <DropdownMenu
                role="listbox"
                aria-label="Repository provider source"
              >
                {providerOptions.map(({ value, name, Icon }) => (
                  <DropdownItem
                    key={value}
                    ref={value === provider ? focusOnMount : undefined}
                    role="option"
                    aria-selected={value === provider}
                    tabIndex={-1}
                    $active={value === provider}
                    onClick={() => chooseProvider(value)}
                    onKeyDown={(e) => handleOptionKeyDown(e, value)}
                  >
                    <Icon />
                    {name}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            )}
          </CustomDropdownContainer>
          <DropdownDivider />
          <UnifiedInput
            placeholder={
              provider === 'forgejo' ? 'host/user/repo' : 'user/repo'
            }
            value={repoInput}
            onChange={(e) => handleRepoInputChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !isLoading && repoInput.trim() !== '') {
                e.preventDefault();
                onLoad();
              }
            }}
            disabled={isLoading}
            aria-label="Repository URL or path"
            data-testid="repo-input"
          />
          <LoadButton
            onClick={onLoad}
            disabled={isLoading || !repoInput}
            aria-label="Load configuration from repository"
            data-testid="repo-load-button"
          >
            {isRepoLoading ? (
              <Spinner />
            ) : (
              <span
                className="material-symbols-outlined"
                style={{ display: 'block' }}
              >
                cloud_download
              </span>
            )}
          </LoadButton>
        </UnifiedInputGroup>
      </RepoInputContainer>
    </OptionBox>
  );
};

export default WelcomeRepositoryOption;
