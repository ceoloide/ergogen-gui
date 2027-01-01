import { render, screen } from '@testing-library/react';
import styled from 'styled-components';
import Logo from './Logo';

describe('Logo', () => {
  it('shows the logo of the build with its default name', () => {
    // Act
    render(<Logo />);

    // Assert
    expect(screen.getByRole('img', { name: 'Ergogen logo' })).toHaveAttribute(
      'src',
      '/ergogen.png'
    );
  });

  it('takes its style from styled(Logo), and its attributes from the caller', () => {
    // Arrange
    const LargeLogo = styled(Logo)`
      width: 96px;
    `;

    // Act
    render(<LargeLogo alt="Home" draggable="false" />);

    // Assert
    const logo = screen.getByRole('img', { name: 'Home' });
    expect(logo).toHaveStyle({ width: '96px' });
    expect(logo).toHaveAttribute('draggable', 'false');
  });
});
