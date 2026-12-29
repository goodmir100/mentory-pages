import type {Course,Category} from '../types';
export type Validation={ok:true;data:Course[]}|{ok:false;path:string;message:string};
function nonEmpty(v:unknown):v is string{return typeof v==='string'&&v.trim().length>0}
function category(v:unknown):v is Category{return v==='frontend'||v==='fullstack'||v==='quality'}
function integerAtLeast(v:unknown,min:number):v is number{return typeof v==='number'&&Number.isInteger(v)&&v>=min}
export function validateCourses(input:unknown):Validation{
  const fail=(path:string,message:string):Validation=>({ok:false,path,message});
  if(!Array.isArray(input)) return fail('$','Ожидается массив');
  const data:Course[]=[];
  for(let i=0;i<input.length;i++){
    const row:unknown=input[i];const p='$['+i+']';
    if(typeof row!=='object'||row===null||Array.isArray(row))return fail(p,'Ожидается объект');
    if(!('id'in row)||!nonEmpty(row.id))return fail(p+'.id','Нужна непустая строка');
    if(!('title'in row)||!nonEmpty(row.title))return fail(p+'.title','Нужна непустая строка');
    if(!('category'in row)||!category(row.category))return fail(p+'.category','Неизвестная категория');
    if(!('seats'in row)||!integerAtLeast(row.seats,0))return fail(p+'.seats','Целое число от 0');
    if(!('version'in row)||!integerAtLeast(row.version,1))return fail(p+'.version','Целое число от 1');
    data.push({id:row.id,title:row.title,category:row.category,seats:row.seats,version:row.version});
  }
  return {ok:true,data};
}
