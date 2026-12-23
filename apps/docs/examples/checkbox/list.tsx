'use client';
import { Checkbox } from '@jiumaru-ui/react';
import { useState } from 'react';

const toppings = ['Cheese', 'Basil', 'Olives'];

export default function Example() {
  const [picked, setPicked] = useState(['Basil']);
  const all = picked.length === toppings.length;
  const row = { display: 'flex', alignItems: 'center', gap: 8 };
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <label style={row}>
        <Checkbox
          checked={all}
          indeterminate={!all && picked.length > 0}
          onCheckedChange={(on) => setPicked(on ? toppings : [])}
        />{' '}
        All toppings
      </label>
      {toppings.map((topping) => (
        <label key={topping} style={{ ...row, marginInlineStart: 28 }}>
          <Checkbox
            checked={picked.includes(topping)}
            onCheckedChange={(on) =>
              setPicked((old) => (on ? [...old, topping] : old.filter((t) => t !== topping)))
            }
          />{' '}
          {topping}
        </label>
      ))}
    </div>
  );
}
