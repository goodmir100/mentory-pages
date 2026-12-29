import { useState } from 'react';
import type { Course } from '../types';
import data from '../courses.json';
import { mount } from '../mount';
const courses: Course[] = data.map(c=>({...c,category:c.category==='fullstack'?'fullstack':c.category==='quality'?'quality':'frontend'}));
type CardProps = {course:Course; selectedId:string|null; onSelect:(id:string)=>void};
function Card({course,selectedId,onSelect}:CardProps){
  return <article><strong>{course.title}</strong><p>{course.category} • {course.seats} мест • v{course.version}</p><button aria-pressed={selectedId===course.id} onClick={()=>onSelect(course.id)}>Выбрать</button></article>;
}
function App(){
  const [selectedId,setSelectedId]=useState<string|null>(null);
  return <><p>Выбрано: {selectedId ?? 'ничего'}</p>{courses.map(course=><Card key={course.id} course={course} selectedId={selectedId} onSelect={setSelectedId}/>)}<button onClick={()=>setSelectedId(null)}>Сбросить</button></>;
}
const sample:Course={id:'demo',title:'Demo',category:'frontend',seats:0,version:1};
export const correct=<Card course={sample} selectedId={null} onSelect={()=>{}}/>;
// @ts-expect-error selectedId must be string | null
export const incorrect=<Card course={sample} selectedId={42} onSelect={()=>{}}/>;
mount('01. Props и состояние карточки',<App/>);
