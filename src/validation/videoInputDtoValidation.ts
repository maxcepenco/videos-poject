import {ValidationError} from "../videos/types/ValidationError";
import {Resolution} from "../videos/types/Video";
import {UpdateVideoInputModel} from "../videos/dto/UpdateVideoInputModel";


export const videoInputDtoValidation = (data: UpdateVideoInputModel ): ValidationError[] => {
    const error: ValidationError [] = []

    if(
        !data.title ||
        typeof data.title !== 'string' ||
        data.title.trim().length > 40
    ){
        error.push({message: 'Invalid title',field: 'title', })
    }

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

    if ( typeof data.canBeDownloaded !== 'boolean') {
        error.push({
            message: 'Invalid canBeDownloaded',
            field: 'canBeDownloaded',
        })
    }

    if (data.minAgeRestriction === undefined) {
        error.push({
            message: 'minAgeRestriction is required',
            field: 'minAgeRestriction',
        })
    } else if (
        data.minAgeRestriction !== null &&
        (typeof data.minAgeRestriction !== 'number' ||
            !Number.isInteger(data.minAgeRestriction) ||
            data.minAgeRestriction < 1 ||
            data.minAgeRestriction > 18)
    ) {
        error.push({
            message: 'Invalid minAgeRestriction',
            field: 'minAgeRestriction',
        })
    }

    if(!data.publicationDate || typeof data.publicationDate !== "string"){
        error.push({
            message: 'PublicationDate is required',
            field: 'publicationDate'
        })
    } else {
        const dateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z?$/
        if(!dateRegex.test(data.publicationDate)){
            error.push({
                message:'Invalid publicationDate format',
                field: 'publicationDate',
            })
        }
    }


    return error
}