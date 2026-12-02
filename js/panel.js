import { getMembers, createMember, deleteMember } from "./api.js";

const form = document.getElementById("member-form");
const submitBtn = document.getElementById("submit-btn");
const statusMessage = document.getElementById("status-message");
const tableWrapper = document.getElementById("members-table-wrapper");
const membersList = document.getElementById("members-list");

function setState(state, members = []) {
  statusMessage.className = "alert d-none";
  tableWrapper.classList.add("d-none");

  if (state === "loading") {
    statusMessage.textContent = "Cargando socios…";
    statusMessage.classList.remove("d-none");
    statusMessage.classList.add("alert-info");
    return;
  }

  if (state === "empty") {
    statusMessage.textContent = "No hay socios registrados";
    statusMessage.classList.remove("d-none");
    statusMessage.classList.add("alert-secondary");
    return;
  }

  if (state === "error") {
    statusMessage.textContent = "No pudimos conectar con el servidor";
    statusMessage.classList.remove("d-none");
    statusMessage.classList.add("alert-danger");
    return;
  }

  if (state === "data") {
    renderMembers(members);
    tableWrapper.classList.remove("d-none");
  }
}

function renderMembers(members) {
  membersList.innerHTML = members
    .map(
      (member) => `
      <tr>
        <td>${member.name}</td>
        <td>${member.document}</td>
        <td>${member.plan}</td>
        <td>
          <button
            type="button"
            class="btn btn-danger btn-sm"
            data-delete-id="${member.id}"
          >
            Eliminar
          </button>
        </td>
      </tr>
    `
    )
    .join("");
}

async function loadMembers() {
  setState("loading");
  try {
    const members = await getMembers();
    if (members.length === 0) {
      setState("empty");
    } else {
      setState("data", members);
    }
  } catch (err) {
    setState("error");
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  submitBtn.disabled = true;
  submitBtn.textContent = "Inscribiendo…";

  const newMember = {
    name: form.name.value.trim(),
    document: form.document.value.trim(),
    birthDate: form.birthDate.value,
    plan: form.plan.value,
  };

  try {
    await createMember(newMember);
    form.reset();
    await loadMembers();
  } catch (err) {
    setState("error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Inscribir";
  }
});

membersList.addEventListener("click", async (e) => {
  const deleteBtn = e.target.closest("[data-delete-id]");
  if (!deleteBtn) return;

  const id = deleteBtn.dataset.deleteId;
  deleteBtn.disabled = true;

  try {
    await deleteMember(id);
    await loadMembers();
  } catch (err) {
    setState("error");
  }
});

loadMembers();