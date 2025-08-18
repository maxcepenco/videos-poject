import express, {Express} from "express";
import {videosRouter} from "./routers/video.router";
import {testRouter} from "./testingRouter/testingRouter";


export const setupApp = (app:Express) => {
    app.use(express.json())

    app.use('/videos', videosRouter)
    app.use('/testing', testRouter);
}