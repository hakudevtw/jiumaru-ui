'use client';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from '@jiumaru-ui/react';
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
    <NavigationMenu aria-label="Shop">
      <NavigationMenuItem>
        <NavigationMenuTrigger active={page !== 'about'}>Goods</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink {...link('stickers')}>Stickers</NavigationMenuLink>
          <NavigationMenuLink {...link('postcards')}>Postcards</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink {...link('about')}>About</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenu>
  );
}
