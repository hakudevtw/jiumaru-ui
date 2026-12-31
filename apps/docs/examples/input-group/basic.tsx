'use client';
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon, SearchIcon } from '@jiumaru-ui/icons';
import { Button, Input, InputAddon, InputGroup, Kbd, Spinner, Textarea } from '@jiumaru-ui/react';
import { useState } from 'react';

export default function Example() {
  const [shown, setShown] = useState(false);
  const [amount, setAmount] = useState('');
  const [copied, setCopied] = useState(false);
  const [comment, setComment] = useState('');
  return (
    <div style={{ display: 'grid', gap: 20, maxWidth: 300 }}>
      <InputGroup>
        <InputAddon>
          <SearchIcon />
        </InputAddon>
        <Input aria-label="Search" placeholder="Search" />
        <InputAddon>
          <Kbd rough={1}>⌘K</Kbd>
        </InputAddon>
      </InputGroup>
      <InputGroup>
        <Input aria-label="Password" placeholder="Password" type={shown ? 'text' : 'password'} />
        <InputAddon>
          <Button
            variant="ghost"
            size="sm"
            aria-label={shown ? 'Hide password' : 'Show password'}
            onClick={() => setShown(!shown)}
          >
            {shown ? <EyeOffIcon /> : <EyeIcon />}
          </Button>
        </InputAddon>
      </InputGroup>
      <InputGroup>
        <InputAddon>https://</InputAddon>
        <Input aria-label="Website" placeholder="example" />
        <InputAddon>.com</InputAddon>
      </InputGroup>
      <InputGroup>
        <InputAddon>$</InputAddon>
        <Input
          aria-label="Amount"
          placeholder="0"
          inputMode="numeric"
          value={amount}
          onValueChange={(value) => setAmount(value.replace(/\D/g, ''))}
        />
        <InputAddon>USD</InputAddon>
      </InputGroup>
      <InputGroup>
        <Input aria-label="Share link" readOnly value="https://ui.jiumaru.com" />
        <InputAddon>
          <Button
            variant="ghost"
            size="sm"
            aria-label={copied ? 'Copied' : 'Copy'}
            onClick={() => {
              void navigator.clipboard?.writeText('https://ui.jiumaru.com');
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
          </Button>
        </InputAddon>
      </InputGroup>
      <InputGroup>
        <Input aria-label="Saving" placeholder="Saving" />
        <InputAddon>
          <Spinner label="Saving" />
        </InputAddon>
      </InputGroup>
      <InputGroup>
        <Textarea
          aria-label="Comment"
          placeholder="What is on your mind?"
          maxLength={120}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
        <InputAddon>
          <span>{comment.length} / 120</span>
          <Button size="sm" disabled={!comment} onClick={() => setComment('')}>
            Send
          </Button>
        </InputAddon>
      </InputGroup>
    </div>
  );
}
