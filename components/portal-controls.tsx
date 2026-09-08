'use client';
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
  const opts = options.map((o) =>
    typeof o === 'string' ? { value: o, label: o } : o,
  );
  const [own, setOwn] = useState(initial || opts[0]?.value || '');
  const selected = value ?? own;
  return (
    <label className="p-field">
      <span>{label}</span>
      {name && <input type="hidden" name={name} value={selected} />}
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
        <SelectTrigger className="w-full min-h-11 bg-white" aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {opts.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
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
  return (
    <label className="p-field">
      <span>{label}</span>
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
  return (
    <label className="p-field p-wide">
      <span>{label}</span>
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
  return (
    <div className="p-empty">
      <strong>暂无记录</strong>
      <p>{children}</p>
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
  return (
    <div className="p-table">
      <Table>
        <TableHeader>
          <TableRow>
            {headers.map((h) => (
              <TableHead key={h}>{h}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r, i) => (
            <TableRow key={i}>
              {r.map((v, j) => (
                <TableCell key={j}>{v}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
