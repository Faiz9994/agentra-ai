
import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";

const firebaseCredentials = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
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
