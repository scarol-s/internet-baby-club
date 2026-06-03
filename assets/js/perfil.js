import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "../index.html";
    return;
  }

  // Mostra nome e foto do Google
  document.getElementById('user-display-name').textContent = user.displayName || "Meu Perfil";

  // Carrega dados salvos no Firestore
  const docRef = doc(db, "usuarios", user.uid);
  const docSnap = await getDoc(docRef);
  const dados = docSnap.exists() ? docSnap.data() : {};

  // Preenche os campos com os dados salvos
  document.getElementById('campo-nome').value       = dados.nome       || user.displayName || "";
  document.getElementById('campo-email').value      = dados.email      || user.email       || "";
  document.getElementById('campo-cpf').value        = dados.cpf        || "";
  document.getElementById('campo-telefone').value   = dados.telefone   || "";
  document.getElementById('campo-nascimento').value = dados.nascimento  || "";
  document.getElementById('campo-endereco').value   = dados.endereco   || "";
  document.getElementById('campo-tamanho').value    = dados.tamanho    || "M";

  // Botão salvar
  document.getElementById('btn-salvar-dados').addEventListener('click', async () => {
    await setDoc(docRef, {
      nome:        document.getElementById('campo-nome').value,
      email:       document.getElementById('campo-email').value,
      cpf:         document.getElementById('campo-cpf').value,
      telefone:    document.getElementById('campo-telefone').value,
      nascimento:  document.getElementById('campo-nascimento').value,
      endereco:    document.getElementById('campo-endereco').value,
      tamanho:     document.getElementById('campo-tamanho').value,
    }, { merge: true });
    alert("Alterações salvas ✓");
  });

  // Botão sair
  const btnLogout = document.getElementById('btn-logout-perfil');
  if (btnLogout) {
    btnLogout.addEventListener('click', async () => {
      await signOut(auth);
      window.location.href = "../index.html";
    });
  }
});