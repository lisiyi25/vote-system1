import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {

 apiKey: "你的key",

 authDomain: "你的domain",

 databaseURL: "你的databaseURL",

 projectId: "你的projectId",

 storageBucket: "你的bucket",

 messagingSenderId: "你的senderId",

 appId: "你的appId"

};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);