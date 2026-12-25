'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/dropdown-menu.css';
import '@jiumaru-ui/core/combobox.css';
import '@jiumaru-ui/core/command.css';
import '@jiumaru-ui/core/focus.css';
import { Autocomplete as Base } from '@base-ui/react/autocomplete';
import { SearchIcon } from '@jiumaru-ui/icons';
import { useState, type ReactNode } from 'react';
import { cx } from './cx';
import { Dialog, DialogContent } from './dialog';
import { Scroller } from './scroll-area';

export type CommandItem = {
  /** Has to be different for every command. */
  value: string;
  label: string;
  icon?: ReactNode;
  /** Shown at the end of the row, such as `⌘S`. Listening for the keys is up to you. */
  shortcut?: string;
  /** More words that find it. */
  keywords?: string[];
  disabled?: boolean;
  onSelect?: () => void;
};
export type CommandGroup = { label: string; items: CommandItem[] };

export type CommandProps = {
  groups: CommandGroup[];
  /** Runs for any command, after its own `onSelect`. */
  onSelect?: (item: CommandItem) => void;
  /** Told what is typed, for a list that depends on it. It is empty again when the box goes away. */
  onQueryChange?: (query: string) => void;
  placeholder?: string;
  /** Shown when nothing matches. */
  emptyText?: string;
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  autoFocus?: boolean;
  className?: string;
};

const words = ({ label, keywords = [] }: CommandItem) => [label, ...keywords].join(' ');

/** A search box over a list of commands. */
export function Command({
  groups,
  onSelect,
  onQueryChange,
  placeholder = 'Search for a command',
  emptyText = 'No results',
  rough,
  autoFocus,
  className,
}: CommandProps) {
  const [query, setQuery] = useState('');
  const { contains } = Base.useFilter();
  return (
    <Base.Root
      inline
      open
      items={groups}
      autoHighlight="always"
      keepHighlight
      value={query}
      onValueChange={(value, { reason }) => {
        // choosing a command would otherwise type its name into the box
        if (reason === 'item-press') return;
        setQuery(value);
        onQueryChange?.(value);
      }}
      itemToStringValue={words}
      // full width letters, as a Chinese or Japanese keyboard may leave them, count as plain ones
      filter={(item, typed, toText) => contains(item, typed.normalize('NFKC'), toText)}
    >
      <div className={cx('sk-command', className)} data-rough={rough}>
        <div className="sk-command__search">
          <SearchIcon aria-hidden="true" />
          <span className="sk-input">
            <Base.Input
              className="sk-input__control"
              placeholder={placeholder}
              aria-label={placeholder}
              autoFocus={autoFocus}
            />
          </span>
        </div>
        <Base.Empty className="sk-combobox__empty">{emptyText}</Base.Empty>
        <Scroller className="sk-command__list" tabIndex={undefined}>
          <Base.List>
            {(group: CommandGroup) => (
              <Base.Group key={group.label} items={group.items} className="sk-command__group">
                <Base.GroupLabel className="sk-menu__label">{group.label}</Base.GroupLabel>
                <Base.Collection>
                  {(item: CommandItem) => (
                    <Base.Item
                      key={item.value}
                      value={item}
                      disabled={item.disabled}
                      className="sk-menu__item"
                      onClick={() => {
                        item.onSelect?.();
                        onSelect?.(item);
                      }}
                    >
                      {item.icon}
                      {item.label}
                      {item.shortcut && (
                        <span className="sk-command__shortcut">{item.shortcut}</span>
                      )}
                    </Base.Item>
                  )}
                </Base.Collection>
              </Base.Group>
            )}
          </Base.List>
        </Scroller>
      </div>
    </Base.Root>
  );
}

export type CommandDialogProps = CommandProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Names the window, for screen readers. */
  label?: string;
};

/** The same list in a window over the page. It closes once a command is chosen. */
export function CommandDialog({
  open,
  onOpenChange,
  label = 'Commands',
  onSelect,
  ...props
}: CommandDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-label={label}
        rough={props.rough}
        showClose={false}
        className="sk-command-dialog"
      >
        <Command
          {...props}
          autoFocus
          onSelect={(item) => {
            onOpenChange(false);
            onSelect?.(item);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
