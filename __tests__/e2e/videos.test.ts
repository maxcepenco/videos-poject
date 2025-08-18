import {setupApp} from "../../src/setup-app";
import request from "supertest";
import express from "express";
import {UpdateVideoInputModel} from "../../src/videos/dto/UpdateVideoInputModel";
import {Resolution} from "../../src/videos/types/Video";
import {HttpStatuses} from "../../src/core/utils/httpStatuuses";
import {CreateVideoInputModel} from "../../src/videos/dto/CreateVideoModule";


describe('Video API', () => {
    const app = express();
    setupApp(app);

    const testVideoData: CreateVideoInputModel = {
        title: 'Test Video',
        author: 'Test Author',
        availableResolutions: [Resolution.P144, Resolution.P720],
    };

    beforeAll(async () => {
        await request(app).delete('/testing/all-data').expect(HttpStatuses.NoContent_204);
    });

    it('should create video; POST /videos', async () => {
        const newVideo: CreateVideoInputModel = {
            ...testVideoData,
            title: 'New Amazing Video',
            author: 'John Doe',
        };

        await request(app)
            .post('/videos')
            .send(newVideo)
            .expect(HttpStatuses.Created_201);
    });

    it('should return videos list; GET /videos', async () => {
        await request(app)
            .post('/videos')
            .send({ ...testVideoData, title: 'First Video' })
            .expect(HttpStatuses.Created_201);

        await request(app)
            .post('/videos')
            .send({ ...testVideoData, title: 'Second Video' })
            .expect(HttpStatuses.Created_201);

        const videoListResponse = await request(app)
            .get('/videos')
            .expect(HttpStatuses.Ok_200);

        expect(videoListResponse.body).toBeInstanceOf(Array);
        expect(videoListResponse.body.length).toBeGreaterThanOrEqual(2);
    });

    it('should return video by id; GET /videos/:id', async () => {
        const createResponse = await request(app)
            .post('/videos')
            .send({ ...testVideoData, title: 'Single Video' })
            .expect(HttpStatuses.Created_201);

        const getResponse = await request(app)
            .get(`/videos/${createResponse.body.id}`)
            .expect(HttpStatuses.Ok_200);

        expect(getResponse.body).toEqual({
            ...createResponse.body,
            id: expect.any(Number),
            createdAt: expect.any(String),
            publicationDate: expect.any(String),
        });
    });

    it('should update video; PUT /videos/:id', async () => {
        const createResponse = await request(app)
            .post('/videos')
            .send({ ...testVideoData, title: 'Video To Update' })
            .expect(HttpStatuses.Created_201);

        const videoUpdateData: UpdateVideoInputModel = {
            title: 'Updated Video Title',
            author: 'Updated Author',
            availableResolutions: [Resolution.P1080, Resolution.P1440],
            canBeDownloaded: true,
            minAgeRestriction: 16,
            publicationDate: '2025-08-20T10:00:00.000Z',
        };

        await request(app)
            .put(`/videos/${createResponse.body.id}`)
            .send(videoUpdateData)
            .expect(HttpStatuses.NoContent_204);

        const videoResponse = await request(app).get(
            `/videos/${createResponse.body.id}`,
        );

        expect(videoResponse.body).toEqual({
            ...videoUpdateData,
            id: createResponse.body.id,
            createdAt: expect.any(String),
        });
    });

    it('DELETE /videos/:id and check after NOT FOUND', async () => {
        const {
            body: { id: createdVideoId },
        } = await request(app)
            .post('/videos')
            .send({ ...testVideoData, title: 'Video To Delete' })
            .expect(HttpStatuses.Created_201);

        await request(app)
            .delete(`/videos/${createdVideoId}`)
            .expect(HttpStatuses.NoContent_204);

        const videoResponse = await request(app).get(
            `/videos/${createdVideoId}`,
        );

        expect(videoResponse.status).toBe(HttpStatuses.NotFound_404);
    });

    // Validation tests
    it('should return 400 for invalid title; POST /videos', async () => {
        const invalidVideo = {
            ...testVideoData,
            title: 'a'.repeat(41), // too long
        };

        const response = await request(app)
            .post('/videos')
            .send(invalidVideo)
            .expect(HttpStatuses.BadRequest_400);

        expect(response.body.errorsMessages).toContainEqual({
            message: 'Invalid title',
            field: 'title',
        });
    });

    it('should return 400 for invalid author; POST /videos', async () => {
        const invalidVideo = {
            ...testVideoData,
            author: 'a'.repeat(21), // too long
        };

        const response = await request(app)
            .post('/videos')
            .send(invalidVideo)
            .expect(HttpStatuses.BadRequest_400);

        expect(response.body.errorsMessages).toContainEqual({
            message: 'Invalid author',
            field: 'author',
        });
    });

    it('should return 400 for empty availableResolutions; POST /videos', async () => {
        const invalidVideo = {
            ...testVideoData,
            availableResolutions: [],
        };

        const response = await request(app)
            .post('/videos')
            .send(invalidVideo)
            .expect(HttpStatuses.BadRequest_400);

        expect(response.body.errorsMessages).toContainEqual({
            message: 'No videos features',
            field: 'availableResolutions',
        });
    });

    it('should return 400 for invalid resolution; POST /videos', async () => {
        const invalidVideo = {
            ...testVideoData,
            availableResolutions: ['INVALID_RESOLUTION'],
        };

        const response = await request(app)
            .post('/videos')
            .send(invalidVideo)
            .expect(HttpStatuses.BadRequest_400);

        expect(response.body.errorsMessages).toContainEqual({
            message: 'Invalid resolution',
            field: 'availableResolutions',
        });
    });

    it('should return 400 for invalid update data; PUT /videos/:id', async () => {
        const createResponse = await request(app)
            .post('/videos')
            .send({ ...testVideoData, title: 'Video For Invalid Update' })
            .expect(HttpStatuses.Created_201);

        const invalidUpdateData = {
            title: 'a'.repeat(41), // too long
            author: 'Valid Author',
            availableResolutions: [Resolution.P144],
            canBeDownloaded: false,
            minAgeRestriction: null,
            publicationDate: '2025-08-20T10:00:00.000Z',
        };

        const response = await request(app)
            .put(`/videos/${createResponse.body.id}`)
            .send(invalidUpdateData)
            .expect(HttpStatuses.BadRequest_400);

        expect(response.body.errorsMessages).toContainEqual({
            message: 'Invalid title',
            field: 'title',
        });
    });

    it('should return 404 for non-existing video; GET /videos/:id', async () => {
        await request(app)
            .get('/videos/999999')
            .expect(HttpStatuses.NotFound_404);
    });

    it('should return 404 for non-existing video; PUT /videos/:id', async () => {
        const updateData: UpdateVideoInputModel = {
            title: 'Valid Title',
            author: 'Valid Author',
            availableResolutions: [Resolution.P144],
            canBeDownloaded: false,
            minAgeRestriction: null,
            publicationDate: '2025-08-20T10:00:00.000Z',
        };

        await request(app)
            .put('/videos/999999')
            .send(updateData)
            .expect(HttpStatuses.NotFound_404);
    });

    it('should return 404 for non-existing video; DELETE /videos/:id', async () => {
        await request(app)
            .delete('/videos/999999')
            .expect(HttpStatuses.NotFound_404);
    });
});
