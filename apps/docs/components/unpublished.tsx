import { Alert, AlertTitle } from '@jiumaru-ui/react';
import { GUIDE } from '../lib/guide';
import type { Lang } from '../lib/i18n';

/** Said loudly: none of the install commands work until the packages are on npm. */
export const Unpublished = ({ lang }: { lang: Lang }) => (
  <Alert type="warning" className="unpublished">
    <AlertTitle>{GUIDE[lang].unpublished}</AlertTitle>
  </Alert>
);
