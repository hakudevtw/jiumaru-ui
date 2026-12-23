'use client';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from '@tegaki-ui/react';

export default function Example() {
  return (
    <NavigationMenu aria-label="Shop">
      <NavigationMenuItem>
        <NavigationMenuTrigger>Goods</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink href="#">Stickers</NavigationMenuLink>
          <NavigationMenuLink href="#">Postcards</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink active href="#">
          About
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenu>
  );
}
