import {useState} from 'react';
import type {Course} from '../types';
import valid from '../courses.json';
import invalid from '../invalid-courses.json';
import {validateCourses} from '../08/validate';
import {Table,type Column} from '../05/Table';
import {EditForm} from '../09/EditForm';
import {mount} from '../mount';
type Fixture='valid'|'invalid'|'empty';
function Dashboard({courses}:{courses:Course[]}){
  const [rows,setRows]=useState(courses);
  const [selected,setSelected]=useState<string|null>(null);
  const course=rows.find(c=>c.id===selected);
  const columns:Column<Course>[]=[{id:'title',title:'Курс',render:r=>r.title},{id:'seats',title:'Места',render:r=>r.seats},{id:'category',title:'Категория',render:r=>r.category},{id:'edit',title:'Действие',render:r=><button onClick={()=>setSelected(r.id)}>Изменить</button>}];
  return <><Table rows={rows} getRowKey={r=>r.id} columns={columns}/>{course&&<EditForm key={course.id} course={course} onSave={edit=>setRows(old=>old.map(r=>r.id===course.id?{...r,...edit}:r))}/>}</>;
}
function App(){
  const [fixture,setFixture]=useState<Fixture>('valid');
  const raw:unknown=fixture==='valid'?valid:fixture==='invalid'?invalid:[];
  const result=validateCourses(raw);
  return <><p>JSON (unknown) → validation → Course[] model → Table / EditForm</p><button onClick={()=>setFixture('valid')}>Валидные данные</button><button onClick={()=>setFixture('empty')}>Пустой набор</button><button onClick={()=>setFixture('invalid')}>Повреждённый JSON</button>{result.ok?<Dashboard key={fixture} courses={result.data}/>:<p role="alert">Ошибка загрузки: {result.path} — {result.message}</p>}</>;
}
mount('10. Контракты типизированного dashboard',<App/>);
