import { UrlModel } from "../models/url-schema.js";

export const addURL = async (urlObject) => {
    try {
        console.log("Creating document...", urlObject);

        const doc = await UrlModel.create(urlObject);

        console.log("Document created:", doc);

        return doc;
    }
    catch (err) {
        console.log("Create Error:", err);
        throw err;
    }
};

export const getURLByShortId = async (shortid) => {
    try {
        const doc = await UrlModel.findOne({ shortid });
        return doc;
    }
    catch (err) {
        console.log("Find Error:", err);
        throw err;
    }
};