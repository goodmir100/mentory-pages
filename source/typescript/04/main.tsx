import data from '../courses.json';
import {applications} from '../types';
import {mount} from '../mount';
export function groupBy<T>(items:readonly T[],getKey:(item:T)=>string):Record<string,T[]>{
  const groups=new Map<string,T[]>();
  for(const item of items){
    const key=getKey(item);
    const group=groups.get(key);
    if(group) group.push(item);else groups.set(key,[item]);
  }
  return Object.fromEntries(groups);
}
const before=JSON.stringify([data,applications]);
const coursesByCategory=groupBy(data,c=>c.category);
const requestsByStatus=groupBy(applications,a=>a.status);
const empty=groupBy([],()=> '');
const preserved=JSON.stringify([data,applications])===before;
const json=(value:unknown)=>JSON.stringify(value,null,2);
mount('04. Generic-функция группировки',<><h2>Курсы по категории</h2><pre>{json(coursesByCategory)}</pre><h2>Заявки по статусу</h2><pre>{json(requestsByStatus)}</pre><h2>Пустой массив</h2><pre>{json(empty)}</pre><p>Исходные данные не изменились: {String(preserved)}</p></>);
