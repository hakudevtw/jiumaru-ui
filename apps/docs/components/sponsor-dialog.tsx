'use client';
import '@jiumaru-ui/core/drawer-round.css';
import { CoffeeIcon } from '@jiumaru-ui/icons';
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from '@jiumaru-ui/react';
import { useSyncExternalStore } from 'react';
import { SPONSOR_URL } from '../lib/repo';

const PHONE = '(max-width: 760px)';
const watch = (changed: () => void) => {
  const query = matchMedia(PHONE);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
};

/** Ko-fi's form in our own dialog, a drawer on a phone. Nothing of theirs loads until it opens. */
export function SponsorDialog({
  label,
  close,
  outside,
}: {
  label: string;
  close: string;
  /** For a browser that will not pay inside a frame. */
  outside: string;
}) {
  const phone = useSyncExternalStore(
    watch,
    () => matchMedia(PHONE).matches,
    () => false,
  );
  const [Root, Trigger, Content, Title] = phone
    ? [Drawer, DrawerTrigger, DrawerContent, DrawerTitle]
    : [Dialog, DialogTrigger, DialogContent, DialogTitle];
  return (
    <Root>
      <Trigger render={<Button variant="outline" size="sm" className="site-footer__sponsor" />}>
        <CoffeeIcon />
        {label}
      </Trigger>
      <Content
        closeLabel={close}
        className={phone ? 'sponsor-dialog sk-drawer--round' : 'sponsor-dialog'}
      >
        <Title>{label}</Title>
        <iframe
          src={`${SPONSOR_URL}/?hidefeed=true&widget=true&embed=true&preview=true`}
          title="Ko-fi"
          allow="payment"
        />
        <a href={SPONSOR_URL} target="_blank" rel="noreferrer">
          {outside} ↗
        </a>
      </Content>
    </Root>
  );
}
