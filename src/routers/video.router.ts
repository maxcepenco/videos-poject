import {Request, Response, Router} from "express";
import {HttpStatuses} from "../core/utils/httpStatuuses";
import {db} from "../db/db";
import {RequestWithBody, RequestWithParams, RequestWithParamsAndBody} from "../core/utils/requestParams";
import {videoInputDtoValidation} from "../validation/videoInputDtoValidation";
import {InputVideoModel} from "../videos/dto/InputVideoModel";
import {createErrorMessage} from "../core/utils/errorUtils";
import {Video} from "../videos/types/Video";
import {UriParamsCourseModel} from "../videos/dto/UriParamsInputDto";
import {UpdateVideoInputModel} from "../videos/dto/UpdateVideoInputModel";
import {CreateVideoInputModel} from "../videos/dto/CreateVideoModule";
import {createVideoValidation} from "../validation/createVideoVlidation";


export const videosRouter = Router({})

videosRouter
    .get('', (req:Request, res:Response) => {res.status(HttpStatuses.Ok_200).send( db.videos)})

    .post('',(req:RequestWithBody<CreateVideoInputModel>, res: Response) => {
    const errors = createVideoValidation(req.body)

    if(errors.length > 0) {
        res.status(HttpStatuses.BadRequest_400).send(createErrorMessage(errors))
        return
    }
        const now = new Date();
    const newVideo:Video = {
        id: Date.now(),
        title: req.body.title,
        author: req.body.author,
        canBeDownloaded:false,
        minAgeRestriction: null,
        createdAt: now.toISOString(),
        publicationDate: new Date(now.getTime() + 24 * 60 * 60 *1000).toISOString(),
        availableResolutions: req.body.availableResolutions,
    }

    db.videos.push(newVideo)
    res.status(HttpStatuses.Created_201).send(newVideo)

    })

    .get('/:id',(req:RequestWithParams<UriParamsCourseModel>,res:Response) => {
        const foundVideo = db.videos.find( v => v.id === +req.params.id)
        if(!foundVideo) {
            res.status(HttpStatuses.NotFound_404).send()
            return
        }
        res.status(HttpStatuses.Ok_200).send(foundVideo)
    })

    .put('/:id',(req:RequestWithParamsAndBody<UriParamsCourseModel, UpdateVideoInputModel>, res:Response) =>{
        const foundVideo = db.videos.findIndex( v => v.id === +req.params.id)
        if(foundVideo === -1) {
            res.status(HttpStatuses.NotFound_404).send()
            return
        }
        const errors = videoInputDtoValidation(req.body)
        if(errors.length > 0) {
            res.status(HttpStatuses.BadRequest_400).send(createErrorMessage(errors))
            return
        }
        const updateVideo = db.videos[foundVideo]

        updateVideo.title = req.body.title
        updateVideo.author = req.body.author
        updateVideo.availableResolutions = req.body.availableResolutions
        updateVideo.canBeDownloaded = req.body.canBeDownloaded
        updateVideo.minAgeRestriction = req.body.minAgeRestriction
        updateVideo.publicationDate = req.body.publicationDate

        res.status(HttpStatuses.NoContent_204).send()
    })

    .delete('/:id',(req:RequestWithParams<UriParamsCourseModel>, res:Response) => {
        const id = parseInt(req.params.id)
        const videoIndex = db.videos.findIndex( v => v.id === id)
        if(videoIndex === -1) {
            res.status(HttpStatuses.NotFound_404).send()
            return
        }
        db.videos.splice(videoIndex, 1)

        res.status(HttpStatuses.NoContent_204).send()
    })




