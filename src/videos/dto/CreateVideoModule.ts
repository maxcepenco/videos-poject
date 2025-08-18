import {Resolution} from "../types/Video";

export type CreateVideoInputModel = {
    title: string,
    author: string,
    availableResolutions: Resolution[],

}