import { auth, googleProvider, signInWithPopup } from "./firebase-config.js";

async function loginComGoogle() {
  try {
    const resultado = await signInWithPopup(auth, googleProvider);
    console.log("Logado:", resultado.user.displayName);
  } catch (erro) {
    console.error("Erro:", erro.message);
    alert("Ops, erro ao logar com o Google.");
  }
}

const btnGoogle = document.getElementById('btn-google');
if (btnGoogle) btnGoogle.addEventListener('click', loginComGoogle);

const btnGoogleCadastro = document.getElementById('btn-google-cadastro');
if (btnGoogleCadastro) btnGoogleCadastro.addEventListener('click', loginComGoogle);

