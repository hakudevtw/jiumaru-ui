'use client';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from '@tegaki-ui/react';
import { useState } from 'react';

export default function Example() {
  // on a real site this is the page's own address
  const [page, setPage] = useState('about');
  const link = (name: string) => ({
    href: `#${name}`,
    active: page === name,
    closeOnClick: true,
    onClick: () => setPage(name),
  });
  return (
    <NavigationMenu aria-label="商店">
      <NavigationMenuItem>
        <NavigationMenuTrigger active={page !== 'about'}>商品</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink {...link('stickers')}>貼紙</NavigationMenuLink>
          <NavigationMenuLink {...link('postcards')}>明信片</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink {...link('about')}>關於</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenu>
  );
}
