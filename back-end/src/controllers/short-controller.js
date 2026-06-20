import { nanoid } from "nanoid";
import { addURL, getURLByShortId } from "../services/url-service.js";

export const urlShort = async (request, response) => {
    const bigUrl = request.body.bigurl;

    console.log("Big URL:", bigUrl);

    try {
        const num = nanoid(6);

        const doc = await addURL({
            email: "amit@yahoo.com",
            shortid: num,
            bigurl: bigUrl
        });

        if (doc && doc._id) {
            return response.json({
                shorturl: `http://localhost:1234/${num}`
            });
        }

        return response.json({
            error: "Document not saved"
        });

    } catch (err) {
        console.log("Error in Short URL:", err);

        return response.status(500).json({
            error: "Something went wrong",
            message: err.message
        });
    }
};

export const redirectURL = async (request, response) => {
    try {
        const shortid = request.params.shortid;

        console.log("Searching:", shortid);

        const doc = await getURLByShortId(shortid);

        if (!doc) {
            return response.send("URL Not Found");
        }

        return response.redirect(doc.bigurl);

    } catch (err) {
        console.log("Redirect Error:", err);
        return response.send("OOPS Something went Wrong...");
    }
};