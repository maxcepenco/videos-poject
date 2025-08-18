import {Resolution, Video} from "../videos/types/Video";

export const db = {
    videos:<Video[]> [
        {
         id: 1,
         title: 'Video1',
         author: 'Author1',
         canBeDownloaded: false,
         minAgeRestriction: 18,
         createdAt:new Date().toISOString(),
         publicationDate: new Date().toISOString(),
         availableResolutions:[Resolution.P144]
        },
        {
            id: 2,
            title: 'Video2',
            author: 'Author2',
            canBeDownloaded: false,
            minAgeRestriction: null,
            createdAt:new Date().toISOString(),
            publicationDate: new Date().toISOString(),
            availableResolutions:[Resolution.P1440]
        },
        {
            id: 3,
            title: 'Video3',
            author: 'Author3',
            canBeDownloaded: false,
            minAgeRestriction: null,
            createdAt:'2025-06-17T14:18:01.937Z',
            publicationDate: '2025-06-17T14:18:01.937Z',
            availableResolutions:[Resolution.P1440]
        }
    ]
}

