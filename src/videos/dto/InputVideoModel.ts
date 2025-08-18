import {Resolution} from "../types/Video";


export type InputVideoModel = {
    title:string,
    author: string,
    availableResolutions: Resolution[],
    canBeDownloaded: boolean,
    minAgeRestriction: number | null
}
