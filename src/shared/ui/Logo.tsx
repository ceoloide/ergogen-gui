import type { ComponentPropsWithoutRef } from 'react';
import { assetUrl } from '../platform/assetUrl';

type LogoProps = Omit<ComponentPropsWithoutRef<'img'>, 'src'>;

/** The Ergogen logo. Set its size and look with `styled(Logo)`. */
const Logo = ({ alt = 'Ergogen logo', ...props }: LogoProps) => (
  <img {...props} src={assetUrl('ergogen.png')} alt={alt} />
);

export default Logo;
