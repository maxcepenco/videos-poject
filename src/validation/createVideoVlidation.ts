import {CreateVideoInputModel} from "../videos/dto/CreateVideoModule";
import {ValidationError} from "../videos/types/ValidationError";
import {Resolution} from "../videos/types/Video";


export const  createVideoValidation = (data:CreateVideoInputModel): ValidationError[] => {
    const error:ValidationError[] = [];

    //Проверка title
    if(
        !data.title ||
        typeof data.title !== 'string' ||
        data.title.trim().length > 40
    ){
        error.push({message: 'Invalid title',field: 'title', })
    }

    //Проверка author
    if(
        !data.author ||
        typeof data.author !== 'string' ||
        data.author.trim().length > 20
    ){ error.push({message:'Invalid author', field: 'author', }) }

    if(!Array.isArray(data.availableResolutions)) {
        error.push({
            message: 'availableResolutions must be an array',
            field: 'availableResolutions',
        })
    }
    //Проверка Resolution

    if(
        Array.isArray(data.availableResolutions) &&
        data.availableResolutions.length === 0) {
        error.push({
            message: 'No videos features',
            field: 'availableResolutions',
        })
    }

    if(Array.isArray(data.availableResolutions) && data.availableResolutions.length > 0) {
        const allowedFeatures = Object.values(Resolution)
        for( const feature of data.availableResolutions ) {
            if(!allowedFeatures.includes(feature)) {
                error.push({
                    message:'Invalid resolution',
                    field:"availableResolutions",
                })
                break
            }
        }
    }





    return error;
}