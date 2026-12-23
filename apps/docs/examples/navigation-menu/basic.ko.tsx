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
    <NavigationMenu aria-label="상점">
      <NavigationMenuItem>
        <NavigationMenuTrigger active={page !== 'about'}>굿즈</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink {...link('stickers')}>스티커</NavigationMenuLink>
          <NavigationMenuLink {...link('postcards')}>엽서</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink {...link('about')}>소개</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenu>
  );
}
