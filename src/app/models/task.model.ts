export type TaskInfoModel ={
    title: string;
    summary:string;
    date:string;
}

export type taskModel ={
    id: string;
    userId:string;
} & TaskInfoModel;