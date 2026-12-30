import { MailIcon } from '@jiumaru-ui/icons';
import { StickyNote, Tape } from '@jiumaru-ui/react';
import { FOOTER } from '../lib/footer';
import type { Lang } from '../lib/i18n';
import { CONTACT, LICENSE_PAGE } from '../lib/license';
import { ButtonLink } from './button-link';
import { SponsorButton } from './sponsor-button';

/** The note that asks for work: in the footer of a wide screen, behind a button on a phone. */
export function WorkNote({ lang }: { lang: Lang }) {
  const f = FOOTER[lang];
  return (
    <StickyNote className="site-footer__work" rough={1}>
      <Tape position="top" />
      <strong>{f.work}</strong>
      <p>{f.workText}</p>
      <div className="site-footer__buttons">
        <SponsorButton label={f.coffee} />
        <ButtonLink
          variant="outline"
          rough={3}
          className="site-footer__mail"
          href={`mailto:${CONTACT}`}
        >
          <MailIcon />
          {LICENSE_PAGE[lang].write}
        </ButtonLink>
      </div>
    </StickyNote>
  );
}
