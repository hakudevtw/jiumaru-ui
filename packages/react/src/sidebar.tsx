'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/sidebar.css';
import '@jiumaru-ui/core/focus.css';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { PanelLeftIcon } from '@jiumaru-ui/icons';
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { Button, type ButtonProps } from './button';
import { cx } from './cx';
import { Sheet, SheetContent } from './dialog';
import { Scroller } from './scroll-area';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip';

type Context = {
  id: string;
  open: boolean;
  /** On a phone the sidebar is a sheet over the page, with its own open state. */
  mobile: boolean;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  toggle: () => void;
};
const SidebarContext = createContext<Context | null>(null);

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) throw new Error('useSidebar needs a <SidebarProvider> around it');
  return context;
}

const PHONE = '(max-width: 760px)';
const watch = (changed: () => void) => {
  const query = matchMedia(PHONE);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
};

export type SidebarProviderProps = ComponentProps<'div'> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** Goes around the sidebar and the page beside it. */
export function SidebarProvider({
  open: controlled,
  defaultOpen = true,
  onOpenChange,
  className,
  ...props
}: SidebarProviderProps) {
  const id = useId();
  const [inner, setInner] = useState(defaultOpen);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobile = useSyncExternalStore(
    watch,
    () => matchMedia(PHONE).matches,
    () => false,
  );
  const open = controlled ?? inner;
  const toggle = () => {
    if (mobile) return setMobileOpen(!mobileOpen);
    setInner(!open);
    onOpenChange?.(!open);
  };
  return (
    <SidebarContext value={{ id, open, mobile, mobileOpen, setMobileOpen, toggle }}>
      <div {...props} className={cx('sk-sidebar-layout', className)} />
    </SidebarContext>
  );
}

export type SidebarProps = Omit<ComponentProps<'aside'>, 'children'> & {
  /** Closed, it shrinks to its icons, or goes away with `none`. */
  collapsed?: 'icons' | 'none';
  /** Stays above the list while it scrolls. */
  header?: ReactNode;
  /** Stays below it. */
  footer?: ReactNode;
  children?: ReactNode;
  /** Names it, for screen readers. */
  label?: string;
  /** Name of the × button on a phone. */
  closeLabel?: string;
};

export function Sidebar({
  collapsed = 'icons',
  header,
  footer,
  label = 'Sidebar',
  closeLabel,
  className,
  children,
  ...props
}: SidebarProps) {
  const { id, open, mobile, mobileOpen, setMobileOpen } = useSidebar();
  if (mobile)
    return (
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          id={id}
          side="left"
          aria-label={label}
          closeLabel={closeLabel}
          className="sk-sidebar-sheet"
        >
          {header && <div className="sk-sidebar__header">{header}</div>}
          {children}
          {footer && <div className="sk-sidebar__footer">{footer}</div>}
        </SheetContent>
      </Sheet>
    );
  return (
    <aside
      aria-label={label}
      {...props}
      id={id}
      data-state={open ? 'open' : collapsed}
      // out of reach while it is out of sight
      inert={!open && collapsed === 'none'}
      className={cx('sk-sidebar', className)}
    >
      <div className="sk-sidebar__inner">
        {header && <div className="sk-sidebar__header">{header}</div>}
        <Scroller className="sk-sidebar__list" tabIndex={undefined}>
          {children}
        </Scroller>
        {footer && <div className="sk-sidebar__footer">{footer}</div>}
      </div>
    </aside>
  );
}

/** The page beside the sidebar. */
export function SidebarInset({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-sidebar-inset', className)} />;
}

/** A name for the header; only its icon is left when the sidebar shrinks. */
export function SidebarTitle({
  icon,
  className,
  children,
  ...props
}: ComponentProps<'div'> & { icon?: ReactNode }) {
  return (
    <div {...props} className={cx('sk-sidebar__title', className)}>
      {icon}
      <span className="sk-sidebar__text">{children}</span>
    </div>
  );
}

export type SidebarTriggerProps = ButtonProps & {
  /**
   * For a second button, on the page beside a sidebar that has one in its header. It shows only
   * while that one is out of reach: on a phone, and when the sidebar has gone away.
   */
  spare?: boolean;
};

/** Opens and closes the sidebar. Put it in the header, after the title. */
export function SidebarTrigger({
  spare,
  onClick,
  className,
  children,
  ...props
}: SidebarTriggerProps) {
  const { id, open, mobile, mobileOpen, toggle } = useSidebar();
  const button = useRef<HTMLButtonElement>(null);
  const pressed = useRef(false);
  // the one just pressed can be gone now, so the focus goes on to the other
  useEffect(() => {
    if (!pressed.current) return;
    pressed.current = false;
    const reachable = (el: Element) => !el.closest('[inert]') && el.getClientRects().length > 0;
    if (!button.current || reachable(button.current)) return;
    const all = button.current
      .closest('.sk-sidebar-layout')
      ?.querySelectorAll<HTMLElement>('.sk-sidebar__trigger');
    [...(all ?? [])].find(reachable)?.focus();
  }, [open]);
  return (
    <Button
      ref={button}
      variant="ghost"
      size="sm"
      className={cx('sk-sidebar__trigger', spare && 'sk-sidebar__trigger--spare', className)}
      aria-label="Toggle sidebar"
      aria-expanded={mobile ? mobileOpen : open}
      aria-controls={mobile && !mobileOpen ? undefined : id}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        pressed.current = !mobile;
        toggle();
      }}
    >
      {children ?? <PanelLeftIcon aria-hidden="true" />}
    </Button>
  );
}

/** Links under a small title. */
export function SidebarGroup({
  label,
  className,
  children,
  ...props
}: ComponentProps<'div'> & { label?: ReactNode }) {
  const id = useId();
  return (
    <div
      role="group"
      aria-labelledby={label ? id : undefined}
      {...props}
      className={cx('sk-sidebar__group', className)}
    >
      {label && (
        <div id={id} className="sk-sidebar__label">
          {label}
        </div>
      )}
      <ul className="sk-sidebar__menu">{children}</ul>
    </div>
  );
}

export type SidebarItemProps = useRender.ComponentProps<'a'> & {
  /** Shown alone when the sidebar shrinks to its icons. */
  icon?: ReactNode;
  /** The page you are on. */
  isActive?: boolean;
};

/** A link. Pass `render` for a router link or a `<button />`. */
export function SidebarItem({ icon, isActive, render, children, ...props }: SidebarItemProps) {
  const { open, mobile, setMobileOpen } = useSidebar();
  const link = useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>(
      {
        className: 'sk-sidebar__item sk-framed',
        'aria-current': isActive ? 'page' : undefined,
        onClick: () => setMobileOpen(false),
        children: (
          <>
            {icon}
            <span className="sk-sidebar__text">{children}</span>
          </>
        ),
      },
      props,
    ),
  });
  return (
    <li>
      {/* only the icon is left, so the name moves into a tooltip */}
      <Tooltip disabled={open || mobile}>
        <TooltipTrigger render={link} />
        <TooltipContent side="right">{children}</TooltipContent>
      </Tooltip>
    </li>
  );
}
