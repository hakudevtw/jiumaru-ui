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
    <NavigationMenu aria-label="ショップ">
      <NavigationMenuItem>
        <NavigationMenuTrigger active={page !== 'about'}>グッズ</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink {...link('stickers')}>ステッカー</NavigationMenuLink>
          <NavigationMenuLink {...link('postcards')}>ポストカード</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink {...link('about')}>概要</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenu>
  );
}
