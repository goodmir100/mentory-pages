import {useState} from 'react';
import data from '../courses.json';
import {applications} from '../types';
import type {Course,Application} from '../types';
import {Table,type Column} from './Table';
import {mount} from '../mount';
const courses:Course[]=data.map(c=>({...c,category:c.category==='quality'?'quality':c.category==='fullstack'?'fullstack':'frontend'}));
const courseColumns:Column<Course>[]=[{id:'title',title:'Курс',render:r=>r.title},{id:'seats',title:'Места',render:r=>r.seats}];
const requestColumns:Column<Application>[]=[{id:'id',title:'ID',render:r=>r.id},{id:'status',title:'Статус',render:r=>r.status}];
function App(){
  const [rows,setRows]=useState(courses);
  return <><h2>Курсы</h2><button onClick={()=>setRows(r=>[...r].reverse())}>Обратный порядок</button><button onClick={()=>setRows([])}>Очистить</button><button onClick={()=>setRows(courses)}>Восстановить</button><Table rows={rows} getRowKey={r=>r.id} columns={courseColumns}/><h2>Заявки</h2><Table rows={applications} getRowKey={r=>r.id} columns={requestColumns}/></>;
}
mount('05. Generic-таблица с ключом строки',<App/>);
