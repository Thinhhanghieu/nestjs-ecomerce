import React from 'react';

export interface Column<T> {
  key: keyof T | string;
  header: string;
  width?: string;
  render?: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
  emptyText?: string;
}

export function DataTable<T extends { id?: string | number }>({
  columns,
  data,
  onRowClick,
  emptyText = 'No data found.',
}: DataTableProps<T>) {
  const thStyle: React.CSSProperties = {
    padding: '0.75rem 1rem',
    textAlign: 'left',
    fontSize: '0.7rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--color-on-surface-variant)',
    fontFamily: 'var(--font-body)',
    background: 'var(--color-surface-container-low)',
    borderBottom: 'none',
  };

  return (
    <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-lg)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={String(col.key)} style={{ ...thStyle, width: col.width }}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                style={{
                  textAlign: 'center',
                  padding: '3rem',
                  color: 'var(--color-on-surface-variant)',
                  fontSize: '0.875rem',
                }}
              >
                {emptyText}
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr
                key={row.id ?? idx}
                onClick={() => onRowClick?.(row)}
                style={{
                  background: idx % 2 === 0 ? 'var(--color-surface-container-lowest)' : 'var(--color-surface-container-low)',
                  cursor: onRowClick ? 'pointer' : 'default',
                  transition: 'var(--transition-buttery)',
                }}
                onMouseOver={(e) => {
                  if (onRowClick)
                    (e.currentTarget as HTMLElement).style.background =
                      'var(--color-surface-container)';
                }}
                onMouseOut={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    idx % 2 === 0
                      ? 'var(--color-surface-container-lowest)'
                      : 'var(--color-surface-container-low)';
                }}
              >
                {columns.map((col) => (
                  <td
                    key={String(col.key)}
                    style={{
                      padding: '0.875rem 1rem',
                      fontSize: '0.875rem',
                      color: 'var(--color-on-surface)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {col.render
                      ? col.render(row)
                      : String((row as Record<string, unknown>)[col.key as string] ?? '—')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
