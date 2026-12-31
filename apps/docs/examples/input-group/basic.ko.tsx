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
        <Input aria-label="검색" placeholder="검색" />
        <InputAddon>
          <Kbd rough={1}>⌘K</Kbd>
        </InputAddon>
      </InputGroup>
      <InputGroup>
        <Input aria-label="비밀번호" placeholder="비밀번호" type={shown ? 'text' : 'password'} />
        <InputAddon>
          <Button
            variant="ghost"
            size="sm"
            aria-label={shown ? '비밀번호 숨기기' : '비밀번호 보기'}
            onClick={() => setShown(!shown)}
          >
            {shown ? <EyeOffIcon /> : <EyeIcon />}
          </Button>
        </InputAddon>
      </InputGroup>
      <InputGroup>
        <InputAddon>https://</InputAddon>
        <Input aria-label="웹사이트" placeholder="example" />
        <InputAddon>.com</InputAddon>
      </InputGroup>
      <InputGroup>
        <InputAddon>$</InputAddon>
        <Input
          aria-label="금액"
          placeholder="0"
          inputMode="numeric"
          value={amount}
          onValueChange={(value) => setAmount(value.replace(/\D/g, ''))}
        />
        <InputAddon>KRW</InputAddon>
      </InputGroup>
      <InputGroup>
        <Input aria-label="공유 링크" readOnly value="https://ui.jiumaru.com" />
        <InputAddon>
          <Button
            variant="ghost"
            size="sm"
            aria-label={copied ? '복사됨' : '복사'}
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
        <Input aria-label="저장 중" placeholder="저장 중" />
        <InputAddon>
          <Spinner label="저장 중" />
        </InputAddon>
      </InputGroup>
      <InputGroup>
        <Textarea
          aria-label="댓글"
          placeholder="무슨 생각을 하고 있나요?"
          maxLength={120}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
        <InputAddon>
          <span>{comment.length} / 120</span>
          <Button size="sm" disabled={!comment} onClick={() => setComment('')}>
            보내기
          </Button>
        </InputAddon>
      </InputGroup>
    </div>
  );
}
