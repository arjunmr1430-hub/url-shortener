import express from 'express';
import { urlShort, redirectURL } from '../../../controllers/short-controller.js';

export const shortRoute = express.Router();

shortRoute.post('/short-url', urlShort);
shortRoute.get('/:shortid', redirectURL);