'use client';
import { useParams } from 'next/navigation';
import { Broken } from '../../components/broken';
import { isLang } from '../../lib/i18n';

/** A page that crashed; the header still works. */
export default function PageError() {
  const { lang } = useParams<{ lang: string }>();
  return <Broken lang={isLang(lang) ? lang : 'en'} />;
}
