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
        <Input aria-label="搜尋" placeholder="搜尋" />
        <InputAddon>
          <Kbd rough={1}>⌘K</Kbd>
        </InputAddon>
      </InputGroup>
      <InputGroup>
        <Input aria-label="密碼" placeholder="密碼" type={shown ? 'text' : 'password'} />
        <InputAddon>
          <Button
            variant="ghost"
            size="sm"
            aria-label={shown ? '隱藏密碼' : '顯示密碼'}
            onClick={() => setShown(!shown)}
          >
            {shown ? <EyeOffIcon /> : <EyeIcon />}
          </Button>
        </InputAddon>
      </InputGroup>
      <InputGroup>
        <InputAddon>https://</InputAddon>
        <Input aria-label="網站" placeholder="example" />
        <InputAddon>.com</InputAddon>
      </InputGroup>
      <InputGroup>
        <InputAddon>$</InputAddon>
        <Input
          aria-label="金額"
          placeholder="0"
          inputMode="numeric"
          value={amount}
          onValueChange={(value) => setAmount(value.replace(/\D/g, ''))}
        />
        <InputAddon>TWD</InputAddon>
      </InputGroup>
      <InputGroup>
        <Input aria-label="分享連結" readOnly value="https://ui.jiumaru.com" />
        <InputAddon>
          <Button
            variant="ghost"
            size="sm"
            aria-label={copied ? '已複製' : '複製'}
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
        <Input aria-label="儲存中" placeholder="儲存中" />
        <InputAddon>
          <Spinner label="儲存中" />
        </InputAddon>
      </InputGroup>
      <InputGroup>
        <Textarea
          aria-label="留言"
          placeholder="想說什麼？"
          maxLength={120}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
        <InputAddon>
          <span>{comment.length} / 120</span>
          <Button size="sm" disabled={!comment} onClick={() => setComment('')}>
            送出
          </Button>
        </InputAddon>
      </InputGroup>
    </div>
  );
}
