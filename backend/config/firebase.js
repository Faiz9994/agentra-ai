import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";

const firebaseCredentials = {
    projectId: process.env.project_id,
    clientEmail: process.env.client_email,
    privateKey: process.env.private_key?.replace(/\\n/g, "\n"),
};

if (
    !firebaseCredentials.projectId ||
    !firebaseCredentials.clientEmail ||
    !firebaseCredentials.privateKey
) {
    throw new Error("Firebase Admin credentials are missing");
}

export const app = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert(firebaseCredentials),
    });
