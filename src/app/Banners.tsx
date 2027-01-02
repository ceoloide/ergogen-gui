import React from 'react';
import styled from 'styled-components';
import {
  messageOf,
  type NotificationSeverity,
  type NotificationSource,
} from '../shared/notifications/notificationQueue';
import { dismiss } from '../shared/notifications/notificationStore';
import { useNotifications } from '../shared/notifications/useNotifications';
import { theme } from '../shared/theme/theme';

const bannerColors = {
  info: {
    background: theme.colors.info,
    text: theme.colors.infoDark,
  },
  warning: {
    background: theme.colors.warning,
    text: theme.colors.warningDark,
  },
  error: {
    background: theme.colors.error,
    text: theme.colors.errorDark,
  },
  success: {
    background: theme.colors.success,
    text: theme.colors.successDark,
  },
};

const BannerIcon = styled.span.attrs({
  className: 'material-symbols-outlined',
})`
  font-size: ${theme.fontSizes.iconLarge};
  margin-right: 1rem;
`;

const BannerContent = styled.div`
  display: flex;
  align-items: center;
  min-width: 0;
`;

const BannerText = styled.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`;

/** Routing messages come one per line, one for each board. */
const RoutingBannerText = styled(BannerText)`
  white-space: pre-line;
`;

const Banner = styled.div<{ $type: NotificationSeverity }>`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({ $type }) => bannerColors[$type].text};
  background-color: ${({ $type }) => bannerColors[$type].background};
  border: 1px solid ${({ $type }) => bannerColors[$type].text};

  .material-symbols-outlined {
    color: ${({ $type }) => bannerColors[$type].text};
  }
`;

const BannersContainer = styled.div`
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 800px;
  padding: 0 1rem;

  /* On a phone the banners sit in the page flow, between the header and the
     page. They push the page down instead of covering the header or the
     sub-header, so every button stays reachable while a banner shows. They
     leave the stack (z-index: auto), so a dialog of z-index 1000 that the app
     mounts before them stays on top of them. */
  @media (max-width: 639px) {
    position: relative;
    z-index: auto;
    top: auto;
    left: auto;
    transform: none;
    max-width: none;
    flex-shrink: 0;
    max-height: 50%;
    overflow-y: auto;
    gap: 0.5rem;
    padding: 0 0.5rem;

    &:not(:empty) {
      padding-bottom: 0.5rem;
    }
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${theme.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`;

interface BannerProps {
  source: NotificationSource;
  icon: string;
  closeLabel: string;
  testId?: string;
  closeTestId?: string;
  role?: 'status';
  Text?: typeof BannerText;
}

/** The banner of each source, from top to bottom. */
const BANNERS: readonly BannerProps[] = [
  {
    source: 'info',
    icon: 'info',
    closeLabel: 'Close info message',
    testId: 'info-banner',
    closeTestId: 'close-info-banner',
  },
  {
    source: 'deprecationWarning',
    icon: 'warning',
    closeLabel: 'Close warning message',
    testId: 'warning-banner',
    closeTestId: 'close-warning-banner',
  },
  {
    source: 'skippedWarning',
    icon: 'warning',
    closeLabel: 'Close feature warning message',
    testId: 'skipped-injections-banner',
    closeTestId: 'close-skipped-banner',
  },
  {
    source: 'routingWarning',
    icon: 'warning',
    closeLabel: 'Close autorouting message',
    role: 'status',
    Text: RoutingBannerText,
  },
  {
    source: 'error',
    icon: 'error',
    closeLabel: 'Close error message',
    testId: 'error-banner',
    closeTestId: 'close-error-banner',
  },
];

const Banners = () => {
  const notifications = useNotifications();

  return (
    <BannersContainer data-testid="banners-container">
      {BANNERS.map(
        ({
          source,
          icon,
          closeLabel,
          testId,
          closeTestId,
          role,
          Text = BannerText,
        }) => {
          const notification = notifications.find(
            (candidate) => candidate.source === source
          );
          if (!notification) return null;
          return (
            <Banner
              key={source}
              $type={notification.severity}
              role={role}
              data-testid={testId}
            >
              <BannerContent>
                <BannerIcon>{icon}</BannerIcon>
                <Text>{messageOf(notifications, source)}</Text>
              </BannerContent>
              <CloseButton
                type="button"
                onClick={() => dismiss(source)}
                aria-label={closeLabel}
                data-testid={closeTestId}
              >
                &times;
              </CloseButton>
            </Banner>
          );
        }
      )}
    </BannersContainer>
  );
};

export default Banners;
