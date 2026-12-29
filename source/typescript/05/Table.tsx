import type {ReactNode,Key} from 'react';
export type Column<T>={id:string;title:string;render:(row:T)=>ReactNode};
type TableProps<T>={rows:readonly T[];getRowKey:(row:T)=>Key;columns:readonly Column<T>[]};
export function Table<T>({rows,getRowKey,columns}:TableProps<T>){
  if(!rows.length)return <p>Нет данных</p>;
  return <table><thead><tr>{columns.map(c=><th key={c.id}>{c.title}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={getRowKey(row)}>{columns.map(c=><td key={c.id}>{c.render(row)}</td>)}</tr>)}</tbody></table>;
}
