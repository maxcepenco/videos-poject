import {Router,Request,Response} from "express";
import {db} from "../db/db";
import {HttpStatuses} from "../core/utils/httpStatuuses";


export const testRouter = Router({})

testRouter.delete('/all-data', (req: Request, res: Response) => {
    db.videos = []
    res.sendStatus(HttpStatuses.NoContent_204)
})
