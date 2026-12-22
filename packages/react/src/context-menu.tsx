import { ContextMenu as Base } from '@base-ui/react/context-menu';

export const ContextMenu = Base.Root;
export const ContextMenuTrigger = Base.Trigger;
// Base UI builds both menus from the same parts, so items are the DropdownMenu ones
export { DropdownMenuContent as ContextMenuContent } from './dropdown-menu';
