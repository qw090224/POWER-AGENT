'use client';
/* localized-jsx */
import { useLocale } from '@/components/locale-provider';

import { useState, type ReactNode } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
export function Choice({
  name,
  label,
  options,
  value,
  onChange,
  initial,
}: {
  name?: string;
  label: string;
  options: string[] | { value: string; label: string }[];
  value?: string;
  onChange?: (v: string) => void;
  initial?: string;
}) {
  const { t } = useLocale();

  const opts = options.map((o) =>
    typeof o === 'string'
      ? { value: o, label: t(o) }
      : { ...o, label: t(o.label) },
  );
  const [own, setOwn] = useState(initial || opts[0]?.value || '');
  const selected = value ?? own;
  return (
    <label className="p-field">
      <span>{t(label)}</span>
      {t(name && <input type="hidden" name={name} value={selected} />)}
      <Select
        value={selected}
        items={opts}
        onValueChange={(v) => {
          if (v !== null) {
            setOwn(v);
            onChange?.(v);
          }
        }}
      >
        <SelectTrigger
          className="w-full min-h-11 bg-white"
          aria-label={t(label)}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {t(
            opts.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {t(o.label)}
              </SelectItem>
            )),
          )}
        </SelectContent>
      </Select>
    </label>
  );
}
export function Field({
  name,
  label,
  type = 'text',
  initial = '',
  required = true,
  min,
  step,
}: {
  name: string;
  label: string;
  type?: string;
  initial?: string | number;
  required?: boolean;
  min?: number;
  step?: string;
}) {
  const { t } = useLocale();

  return (
    <label className="p-field">
      <span>{t(label)}</span>
      <input
        name={name}
        type={type}
        defaultValue={initial}
        required={required}
        min={min}
        step={step}
        maxLength={500}
        autoComplete="off"
      />
    </label>
  );
}
export function Area({
  name,
  label,
  initial = '',
  required = true,
}: {
  name: string;
  label: string;
  initial?: string;
  required?: boolean;
}) {
  const { t } = useLocale();

  return (
    <label className="p-field p-wide">
      <span>{t(label)}</span>
      <textarea
        name={name}
        defaultValue={initial}
        required={required}
        maxLength={6000}
        rows={3}
      />
    </label>
  );
}
export function Empty({ children }: { children: ReactNode }) {
  const { t } = useLocale();

  return (
    <div className="p-empty">
      <strong>{t('暂无记录')}</strong>
      <p>{t(children)}</p>
    </div>
  );
}
export function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  const { t } = useLocale();

  return (
    <div className="p-table">
      <Table>
        <TableHeader>
          <TableRow>
            {t(headers.map((h) => <TableHead key={h}>{t(h)}</TableHead>))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {t(
            rows.map((r, i) => (
              <TableRow key={i}>
                {t(r.map((v, j) => <TableCell key={j}>{t(v)}</TableCell>))}
              </TableRow>
            )),
          )}
        </TableBody>
      </Table>
    </div>
  );
}
