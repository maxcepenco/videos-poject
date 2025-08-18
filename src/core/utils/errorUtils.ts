import {ValidationError} from "../../videos/types/ValidationError";


export const createErrorMessage = (error: ValidationError[]): {errorsMessages: ValidationError[] } => {
    return {errorsMessages: error}
}