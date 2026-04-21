// Importar Firebase desde CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBiH4ghP6jkkfXbIPvsjliNoghDXAn-RmY",
  authDomain: "musicnet-1b350.firebaseapp.com",
  projectId: "musicnet-1b350",
  storageBucket: "musicnet-1b350.firebasestorage.app",
  messagingSenderId: "194893262912",
  appId: "1:194893262912:web:7d5608fee554e5e04b2fa5",
  measurementId: "G-XR7QVKXN6X"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Crear post
async function crearPost() {
  const input = document.getElementById("postInput");

  // Evita posts vacíos
  if (input.value.trim() === "") return;

  await addDoc(collection(db, "posts"), {
    texto: input.value,
    likes: 0
  });

  input.value = "";
  cargarPosts();
}

// Dar like
async function darLike(id, likesActuales) {
  const postRef = doc(db, "posts", id);

  await updateDoc(postRef, {
    likes: likesActuales + 1
  });

  cargarPosts();
}

// Cargar posts
async function cargarPosts() {
  const feed = document.getElementById("feed");
  feed.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "posts"));

  querySnapshot.forEach((docSnap) => {
    const post = docSnap.data();
    const id = docSnap.id;

    const div = document.createElement("div");

    div.innerHTML = `
      <p>${post.texto}</p>
      <button onclick="darLike('${id}', ${post.likes})">
        ❤️ ${post.likes}
      </button>
      <hr>
    `;

    feed.appendChild(div);
  });
}

// Hacer funciones globales
window.crearPost = crearPost;
window.darLike = darLike;

// Cargar al iniciar
cargarPosts();