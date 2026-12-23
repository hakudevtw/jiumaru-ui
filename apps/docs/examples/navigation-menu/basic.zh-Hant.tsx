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
    <NavigationMenu aria-label="商店">
      <NavigationMenuItem>
        <NavigationMenuTrigger>商品</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink href="#">貼紙</NavigationMenuLink>
          <NavigationMenuLink href="#">明信片</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink active href="#">
          關於
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenu>
  );
}
