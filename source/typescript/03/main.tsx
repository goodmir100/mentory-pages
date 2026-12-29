import {useState} from 'react';
import {mount} from '../mount';
type Selection={selectedId:string|null;select:(id:string)=>void;reset:()=>void};
export function useSelection():Selection{
  const [selectedId,setSelectedId]=useState<string|null>(null);
  return {selectedId,select:setSelectedId,reset:()=>setSelectedId(null)};
}
function Result({selection}:{selection:Selection}){
  return <><p>{selection.selectedId===null?'Ничего не выбрано':selection.selectedId}</p><button onClick={selection.reset}>Сбросить</button></>;
}
function Cards(){
  const selection=useSelection();
  return <section><h2>Курсы</h2>{['react','typescript'].map(id=><button key={id} aria-pressed={id===selection.selectedId} onClick={()=>selection.select(id)}>{id}</button>)}<Result selection={selection}/></section>;
}
function Requests(){
  const selection=useSelection();
  return <section><h2>Заявки</h2><select aria-label="Заявка" value={selection.selectedId??''} onChange={e=>e.currentTarget.value?selection.select(e.currentTarget.value):selection.reset()}><option value="">Нет выбора</option><option value="A1">A1</option><option value="A2">A2</option></select><Result selection={selection}/></section>;
}
export function invalid(selection:Selection){
  // @ts-expect-error select accepts only string ids
  selection.select(1);
}
mount('03. Тип результата custom hook',<><Cards/><Requests/></>);
