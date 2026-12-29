import type {Course} from '../types';
import {mount} from '../mount';
export type CoursePreview=Pick<Course,'id'|'title'|'seats'>;
export type CourseEdit=Partial<Pick<Course,'title'|'seats'>>;
export function applyEdit(course:Readonly<Course>,edit:CourseEdit):Course{
  return {...course,title:edit.title??course.title,seats:edit.seats??course.seats};
}
const original:Readonly<Course>={id:'react',title:'React-интерфейсы',category:'frontend',seats:12,version:1};
const edited=applyEdit(original,{title:'React — обновлённый курс',seats:0});
const preview:CoursePreview={id:edited.id,title:edited.title,seats:edited.seats};
export function typeChecks(){
  applyEdit(original,{title:'New'});applyEdit(original,{seats:0});
  // @ts-expect-error id is not editable
  applyEdit(original,{id:'new'});
  // @ts-expect-error version is not editable
  applyEdit(original,{version:2});
}
mount('06. Utility types и разрешённое изменение',<><h2>Исходная запись</h2><pre>{JSON.stringify(original,null,2)}</pre><h2>Новая запись</h2><pre>{JSON.stringify(edited,null,2)}</pre><h2>CoursePreview</h2><pre>{JSON.stringify(preview,null,2)}</pre><p>Новый объект: {String(original!==edited)}</p></>);
