import { ExternalLinkIcon } from '@jiumaru-ui/icons';
import { Separator } from '@jiumaru-ui/react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink } from '../../../../components/button-link';
import { CodeBlock } from '../../../../components/code-block';
import { Heading } from '../../../../components/heading';
import { InlineCode } from '../../../../components/inline-code';
import { Toc } from '../../../../components/toc';
import { isLang, STRINGS } from '../../../../lib/i18n';
import { CONTACT, CREDIT, LICENSE_PAGE } from '../../../../lib/license';
import { REPO_URL } from '../../../../lib/repo';
import { pageMetadata } from '../../../../lib/seo';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/license'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/license', STRINGS[lang].seoLicense, LICENSE_PAGE[lang].intro);
}

const FOOTER = `<footer>
  <small>© 2026 Your Company</small>
  <small>${CREDIT}</small>
</footer>`;

const ABOUT = `<section>
  <h2>About this app</h2>
  <p>${CREDIT}</p>
</section>`;

export default async function Page({ params }: PageProps<'/[lang]/license'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = LICENSE_PAGE[lang];
  const { copy, copied } = STRINGS[lang];
  return (
    <div className="doc">
      <article className="page">
        <h1>{t.title}</h1>
        <p className="lead">{t.intro}</p>
        <p>
          <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer">
            {t.authoritative}
            <ExternalLinkIcon className="external" />
          </a>
        </p>
        <Heading id="can">{t.can}</Heading>
        <ul>
          {t.canList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Heading id="cannot">{t.cannot}</Heading>
        <ul>
          {t.cannotList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Heading id="credit">{t.credit}</Heading>
        <p className="credit-text">
          <InlineCode text={t.creditText} />
        </p>
        <h3>{t.footer}</h3>
        <div className="credit-demo" lang="en">
          <Separator />
          <div className="credit-demo__footer">
            <small>© 2026 Your Company</small>
            <small>{CREDIT}</small>
          </div>
        </div>
        <CodeBlock code={FOOTER} label="html" copy={copy} copied={copied} />
        <h3>{t.about}</h3>
        <div className="credit-demo" lang="en">
          <strong>About this app</strong>
          <p>{CREDIT}</p>
        </div>
        <CodeBlock code={ABOUT} label="html" copy={copy} copied={copied} />
        <h3>README</h3>
        <CodeBlock code={CREDIT} label="md" copy={copy} copied={copied} />
        <Heading id="no-credit">{t.buy}</Heading>
        <p className="credit-text">{t.buyText}</p>
        <p>
          <ButtonLink variant="outline" href={`mailto:${CONTACT}`}>
            {t.write}
          </ButtonLink>
        </p>
      </article>
      <Toc
        lang={lang}
        items={[
          { id: 'can', label: t.can },
          { id: 'cannot', label: t.cannot },
          { id: 'credit', label: t.credit },
          { id: 'no-credit', label: t.buy },
        ]}
      />
    </div>
  );
}
