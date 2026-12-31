import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { expect, userEvent } from 'storybook/test';
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon, SearchIcon } from '@jiumaru-ui/icons';
import { Button, Input, InputAddon, InputGroup, Kbd, Label, Spinner } from '@jiumaru-ui/react';
import './draft-input-group.css';

/** A draft she has not seen: the examples of shadcn's Input Group, both ways of drawing them. */
const meta = { title: '草稿 Draft input group' } satisfies Meta;
export default meta;
type Story = StoryObj;

type Row = {
  name: string;
  placeholder: string;
  start?: ReactNode;
  end?: ReactNode;
  input?: InputHTMLAttributes<HTMLInputElement>;
};

const LINK = 'https://ui.jiumaru.com';

/** The rows, with what their buttons and fields really do. */
function useRows(): Row[] {
  const [shown, setShown] = useState(false);
  const [sum, setSum] = useState('');
  const [copied, setCopied] = useState(false);
  return [
    { name: '搜尋', start: <SearchIcon />, end: <Kbd rough={1}>⌘K</Kbd>, placeholder: '找元件' },
    {
      name: '密碼',
      placeholder: '密碼',
      input: { type: shown ? 'text' : 'password' },
      end: (
        <Button
          variant="ghost"
          size="sm"
          aria-label={shown ? '隱藏密碼' : '顯示密碼'}
          onClick={() => setShown(!shown)}
        >
          {shown ? <EyeOffIcon /> : <EyeIcon />}
        </Button>
      ),
    },
    { name: '網址', start: 'https://', end: '.com', placeholder: 'example' },
    {
      name: '金額',
      start: '$',
      end: 'TWD',
      placeholder: '0',
      input: {
        inputMode: 'numeric',
        value: sum,
        onChange: (event) => setSum(event.target.value.replace(/\D/g, '')),
      },
    },
    {
      name: '分享連結',
      placeholder: '',
      input: { readOnly: true, value: LINK },
      end: (
        <Button
          variant="ghost"
          size="sm"
          aria-label={copied ? '已複製' : '複製'}
          onClick={() => {
            void navigator.clipboard?.writeText(LINK);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </Button>
      ),
    },
    { name: '儲存中', end: <Spinner label="儲存中" />, placeholder: '儲存中' },
  ];
}

const column = { display: 'grid', gap: 20, maxWidth: 320 } as const;

function BesideRows() {
  return (
    <div style={column}>
      {useRows().map(({ name, start, end, placeholder, input }) => (
        <InputGroup key={name}>
          {start && <InputAddon>{start}</InputAddon>}
          <Input aria-label={name} placeholder={placeholder} {...input} />
          {end && <InputAddon>{end}</InputAddon>}
        </InputGroup>
      ))}
    </div>
  );
}

/** What there is now: the addons beside the line. */
export const Beside: Story = {
  name: 'Input Group（現在：放在旁邊）',
  render: () => <BesideRows />,
};

function Note() {
  const [text, setText] = useState('');
  return (
    <span className="sk-textarea draft-note">
      <textarea
        aria-label="留言"
        className="sk-textarea__control"
        maxLength={120}
        placeholder="想說什麼？"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <span className="draft-row">
        <InputAddon>還可以打 {120 - text.length} 字</InputAddon>
        <Button size="sm" disabled={!text} onClick={() => setText('')}>
          送出
        </Button>
      </span>
    </span>
  );
}

function InsideRows() {
  return (
    <div style={column}>
      {useRows().map(({ name, start, end, placeholder, input }) => (
        <span key={name} className="sk-input draft-line">
          {/* the field first, so focus reaches it before the addons' buttons */}
          <input
            aria-label={name}
            className="sk-input__control"
            placeholder={placeholder}
            style={{ order: 1 }}
            {...input}
          />
          {start && <InputAddon>{start}</InputAddon>}
          {end && <InputAddon style={{ order: 2 }}>{end}</InputAddon>}
        </span>
      ))}
      <div>
        <Label>多行，下面附一列</Label>
        <Note />
      </div>
    </div>
  );
}

export const Inside: Story = {
  name: 'Input Group（草稿：放在同一條線上）',
  render: () => <InsideRows />,
  play: async ({ canvas }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: '留言' }), 'hi');
    await expect(canvas.getByText('還可以打 118 字')).toBeVisible();
    await userEvent.type(canvas.getByRole('textbox', { name: '金額' }), 'a1b2');
    await expect(canvas.getByRole('textbox', { name: '金額' })).toHaveValue('12');
    await userEvent.click(canvas.getByRole('button', { name: '顯示密碼' }));
    await expect(canvas.getByLabelText('密碼', { selector: 'input' })).toHaveAttribute(
      'type',
      'text',
    );
  },
};
