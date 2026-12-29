export type Category = 'frontend' | 'fullstack' | 'quality';
export interface Course { id:string; title:string; category:Category; seats:number; version:number }
export interface Application { id:string; status:'new'|'approved' }
export const applications: Application[] = [{id:'A1',status:'new'},{id:'A2',status:'approved'},{id:'A3',status:'new'}];
