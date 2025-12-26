import admin from "firebase-admin";
import path from "path";
import { readFileSync } from "fs";

const serviceAccountPath = path.resolve(
    process.cwd(),
    "src/config/firebase-service-account.json"
);

const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, "utf8"));

export const firebaseAdmin = admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
});

export default firebaseAdmin;
