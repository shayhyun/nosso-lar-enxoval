
// ==========================================
// CONFIGURAÇÃO DO SUPABASE
// ==========================================

const SUPABASE_URL = "https://fillwbtwlsdcifmnfixw.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ATnicc8SdVO9zeZoQuDeqQ_Aj_vuebL";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

// ==========================================
// CATEGORIAS E ITENS DO ENXOVAL
// ==========================================

const categories = [
  {
    id: "cozinha",
    name: "Cozinha",
    icon: "🍽️",
    subtitle: "O coração da casa merece carinho.",
    items: [
      "Abridor de garrafas",
      "Abridor de latas",
      "Açucareiro",
      "Amassador de batatas",
      "Assadeira de pudim",
      "Assadeiras com fundo removível",
      "Balança de cozinha",
      "Bowls",
      "Canecas",
      "Colher de arroz",
      "Colheres de madeira",
      "Concha",
      "Conjunto de copos",
      "Descanso de panela",
      "Descascador de legumes",
      "Desentupidor de pia",
      "Dispenser para detergente",
      "Escorredor de louça",
      "Escorredor de macarrão",
      "Escumadeira",
      "Escova para lavar louça",
      "Esponjeira",
      "Espátula",
      "Espátulas pequenas",
      "Espremedor de frutas",
      "Faca de pão",
      "Facas de cozinha",
      "Faqueiro de facas",
      "Forma de gelo",
      "Forma de pizza",
      "Fouet (batedor de arame)",
      "Frigideira",
      "Garfo grande",
      "Garrafa térmica",
      "Jarra grande",
      "Jarra pequena",
      "Jogo de panelas",
      "Jogo de pratos de sobremesa",
      "Jogo de pratos fundos",
      "Jogo de pratos rasos",
      "Jogo de xícaras",
      "Kit bowls de inox",
      "Kit de potes de sobremesa",
      "Kit de socar alho",
      "Leiteira",
      "Lixeira",
      "Luva para forno",
      "Manteigueira",
      "Medidores (xícaras e colheres)",
      "Mini mixer para bebidas",
      "Mini processador de alho",
      "Organizador de talheres",
      "Panela de pressão manual",
      "Panos de prato",
      "Pegador de alimentos",
      "Pegador de massa",
      "Peneiras",
      "Pincel culinário",
      "Potes com tampa",
      "Potes herméticos para mantimentos",
      "Potes para café e açúcar",
      "Porta-detergente e esponja",
      "Porta-frios",
      "Porta-guardanapos",
      "Porta-temperos",
      "Ralador",
      "Rodinho de pia",
      "Rolo de abrir massa",
      "Saca-rolhas",
      "Saleiro",
      "Tábua de corte",
      "Tabuleiros",
      "Talheres",
      "Tesoura de cozinha",
      "Toalha de mesa",
      "Travessa funda",
      "Travessa rasa"
    ]
  },
  {
    id: "sala",
    name: "Sala",
    icon: "🛋️",
    subtitle: "Um espaço gostoso para descansar e receber.",
    items: [
      "Almofadas",
      "Buffet (aparador)",
      "Cortinas",
      "Estante de livros",
      "Luminária",
      "Manta para sofá",
      "Objetos decorativos",
      "Rack ou painel",
      "Sapateira",
      "Sofá",
      "Tapete",
      "TV"
    ]
  },
  {
    id: "quarto",
    name: "Quarto",
    icon: "🛏️",
    subtitle: "Conforto e aconchego para recarregar as energias.",
    items: [
      "Cabides",
      "Cama",
      "Cobertor",
      "Cortinas",
      "Edredom",
      "Fronhas extras",
      "Guarda-roupa",
      "Jogo de cama",
      "Lençol com elástico",
      "Mesa para setup",
      "Organizadores",
      "Tapete",
      "Travesseiros"
    ]
  },
  {
    id: "banheiro",
    name: "Banheiro",
    icon: "🧼",
    subtitle: "Pequenos cuidados que fazem diferença.",
    items: [
      "Cesto organizador",
      "Escova sanitária",
      "Jogo de toalhas de banho",
      "Kit banheiro",
      "Lixeira",
      "Porta-algodão",
      "Porta-cotonetes",
      "Porta-escovas",
      "Porta-sabonete",
      "Suporte para papel higiênico",
      "Tapete de banheiro",
      "Toalhas de rosto"
    ]
  },
  {
    id: "lavanderia",
    name: "Lavanderia",
    icon: "🧺",
    subtitle: "Praticidade para a rotina da casa.",
    items: [
      "Bacia",
      "Balde",
      "Cesto de roupa suja",
      "Escova de limpeza",
      "Espanador com extensor",
      "Espanador de pó / mop flexível",
      "Kit de escovas",
      "Mop",
      "Panos de chão",
      "Panos multiuso",
      "Pá de lixo",
      "Pregadores",
      "Rodo",
      "Tábua de passar",
      "Varal",
      "Vassoura"
    ]
  },
  {
    id: "eletrodomesticos",
    name: "Eletrodomésticos",
    icon: "🔌",
    subtitle: "Aliados para deixar o dia a dia mais fácil.",
    items: [
      "Air fryer",
      "Aspirador de pó",
      "Batedeira",
      "Cafeteira",
      "Fogão",
      "Geladeira",
      "Lava e seca",
      "Liquidificador",
      "Máquina de waffles",
      "Micro-ondas",
      "Mixer 3 em 1",
      "Panela de arroz elétrica",
      "Panela de pressão elétrica",
      "Purificador de água",
      "Sanduicheira",
      "Ventilador"
    ]
  },
  {
    id: "organizacao",
    name: "Organização e decoração",
    icon: "🌿",
    subtitle: "O toque final para deixar tudo com a nossa cara.",
    items: [
      "Caixas organizadoras",
      "Cestos decorativos",
      "Difusor de ambiente",
      "Espelho",
      "Plantas",
      "Potes organizadores",
      "Prateleiras",
      "Quadros",
      "Vasos"
    ]
  }
];

// ==========================================
// ESTADO DA APLICAÇÃO
// ==========================================

const storageKey = "nossoLarEnxoval_v1";

let saved = {};
let activeCategory = "cozinha";
let currentUser = null;
let householdId = null;
let realtimeChannel = null;
let syncing = false;

const $ = id => document.getElementById(id);

const tabs = $("category-tabs");
const list = $("items-list");
const dialog = $("add-dialog");
const categorySelect = $("item-category");

// ==========================================
// JANELAS PERSONALIZADAS E NOTIFICAÇÕES
// ==========================================

function createFeedbackElements() {
  if (!$("custom-dialog")) {
    const customDialog = document.createElement("dialog");

    customDialog.id = "custom-dialog";
    customDialog.className = "custom-dialog";

    customDialog.innerHTML = `
      <form id="custom-dialog-form" class="custom-dialog-form">

        <div class="dialog-heading">
          <div>
            <span class="eyebrow" id="custom-dialog-eyebrow"></span>
            <h2 id="custom-dialog-title"></h2>
          </div>

          <button
            type="button"
            class="close-button"
            id="custom-dialog-close"
            aria-label="Fechar"
          >×</button>
        </div>

        <p
          id="custom-dialog-description"
          class="custom-dialog-description"
        ></p>

        <div id="custom-dialog-input-area"></div>

        <div class="dialog-actions">
          <button
            type="button"
            class="cancel-button"
            id="custom-dialog-cancel"
          >
            Cancelar
          </button>

          <button
            type="submit"
            class="save-button"
            id="custom-dialog-confirm"
          >
            Confirmar
          </button>
        </div>

      </form>
    `;

    document.body.appendChild(customDialog);
  }

  if (!$("toast-container")) {
    const container = document.createElement("div");

    container.id = "toast-container";
    container.className = "toast-container";
    container.setAttribute("aria-live", "polite");
    container.setAttribute("aria-atomic", "true");

    document.body.appendChild(container);
  }
}

function showToast(message, type = "success") {
  createFeedbackElements();

  const toast = document.createElement("div");
  toast.className = `custom-toast ${type}`;

  const icon = document.createElement("span");
  icon.className = "toast-icon";
  icon.textContent = type === "success" ? "✓" : "!";

  const text = document.createElement("span");
  text.textContent = message;

  toast.append(icon, text);
  $("toast-container").appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("visible");
  });

  setTimeout(() => {
    toast.classList.remove("visible");

    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function openCustomDialog({
  eyebrow,
  title,
  description = "",
  inputValue = null,
  confirmText = "Confirmar",
  danger = false
}) {
  createFeedbackElements();

  return new Promise(resolve => {
    const customDialog = $("custom-dialog");
    const form = $("custom-dialog-form");
    const inputArea = $("custom-dialog-input-area");
    const confirmButton = $("custom-dialog-confirm");

    $("custom-dialog-eyebrow").textContent = eyebrow;
    $("custom-dialog-title").textContent = title;
    $("custom-dialog-description").textContent = description;

    confirmButton.textContent = confirmText;
    confirmButton.classList.toggle("danger-button", danger);

    inputArea.innerHTML = "";

    let input = null;

    if (inputValue !== null) {
      input = document.createElement("input");

      input.type = "text";
      input.maxLength = 70;
      input.value = inputValue;
      input.required = true;
      input.className = "custom-dialog-input";
      input.placeholder = "Digite o nome do item";

      inputArea.appendChild(input);
    }

    let settled = false;

    const finish = value => {
      if (settled) return;

      settled = true;
      customDialog.close();
      resolve(value);
    };

    const handleSubmit = event => {
      event.preventDefault();

      if (input && !input.value.trim()) {
        input.focus();
        return;
      }

      finish(input ? input.value.trim() : true);
    };

    const handleCancel = () => finish(null);

    const handleDialogCancel = event => {
      event.preventDefault();
      handleCancel();
    };

    form.addEventListener("submit", handleSubmit);

    $("custom-dialog-cancel").addEventListener(
      "click",
      handleCancel
    );

    $("custom-dialog-close").addEventListener(
      "click",
      handleCancel
    );

    customDialog.addEventListener(
      "cancel",
      handleDialogCancel
    );

    customDialog.addEventListener("close", () => {
      form.removeEventListener("submit", handleSubmit);

      $("custom-dialog-cancel").removeEventListener(
        "click",
        handleCancel
      );

      $("custom-dialog-close").removeEventListener(
        "click",
        handleCancel
      );

      customDialog.removeEventListener(
        "cancel",
        handleDialogCancel
      );

      if (!settled) {
        settled = true;
        resolve(null);
      }
    }, { once: true });

    customDialog.showModal();

    if (input) {
      input.focus();
      input.select();
    }
  });
}

function askForItemName(currentName) {
  return openCustomDialog({
    eyebrow: "EDITAR ITEM",
    title: "Vamos atualizar?",
    description: "Altere o nome do item da nossa checklist.",
    inputValue: currentName,
    confirmText: "Salvar alteração"
  });
}

function confirmItemDeletion(itemName) {
  return openCustomDialog({
    eyebrow: "REMOVER ITEM",
    title: "Tem certeza?",
    description: `Deseja excluir "${itemName}" da nossa checklist? Essa alteração também será sincronizada.`,
    confirmText: "Sim, excluir",
    danger: true
  });
}

// ==========================================
// LOCALSTORAGE E MIGRAÇÃO
// ==========================================

function readLocalStorage() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    return {};
  }
}

function normalizeName(name) {
  return String(name || "").trim().toLocaleLowerCase("pt-BR");
}

function getAlphabeticalItems(items) {
  return [...items].sort((a, b) =>
    a.name.localeCompare(b.name, "pt-BR", {
      sensitivity: "base"
    })
  );
}

function getLegacyItems() {
  const oldData = readLocalStorage();

  return Object.entries(oldData).flatMap(([categoryId, items]) => {
    if (!Array.isArray(items)) return [];

    return items
      .filter(item => item && item.name)
      .map(item => ({
        category_id: categoryId,
        name: String(item.name).trim(),
        done: !!item.done,
        is_custom: !!item.is_custom ||
          String(item.id || "").startsWith("custom-")
      }));
  });
}

function saveLocal() {
  localStorage.setItem(storageKey, JSON.stringify(saved));
}

function makeDefaultList() {
  const oldItems = getLegacyItems();
  const oldByName = new Map();

  oldItems.forEach(item => {
    const key = normalizeName(item.name);

    if (!oldByName.has(key) || item.done) {
      oldByName.set(key, item);
    }
  });

  const result = {};

  categories.forEach(category => {
    const defaults = category.items.map((name, index) => {
      const old = oldByName.get(normalizeName(name));

      return {
        id: old?.id || `${category.id}-${index}`,
        name,
        done: !!old?.done,
        is_custom: false
      };
    });

    const defaultNames = new Set(
      category.items.map(normalizeName)
    );

    const custom = oldItems
      .filter(item =>
        item.category_id === category.id &&
        item.is_custom &&
        !defaultNames.has(normalizeName(item.name))
      )
      .map((item, index) => ({
        id: `custom-local-${category.id}-${index}`,
        name: item.name,
        done: item.done,
        is_custom: true
      }));

    result[category.id] = [...defaults, ...custom];
  });

  oldItems.forEach(item => {
    if (categories.some(category => category.id === item.category_id)) return;
    if (!item.is_custom) return;

    const exists = Object.values(result).flat().some(entry =>
      normalizeName(entry.name) === normalizeName(item.name)
    );

    if (!exists) {
      result.organizacao.push({
        id: `custom-local-${Date.now()}-${Math.random()}`,
        name: item.name,
        done: item.done,
        is_custom: true
      });
    }
  });

  return result;
}

// ==========================================
// INTERFACE E PROGRESSO
// ==========================================

function totals() {
  const all = Object.values(saved).flat();

  return {
    all: all.length,
    done: all.filter(item => item.done).length
  };
}

function updateProgress() {
  const { all, done } = totals();
  const percent = all ? Math.round((done / all) * 100) : 0;

  $("progress-percent").textContent = `${percent}%`;
  $("progress-fill").style.width = `${percent}%`;

  $("progress-count").textContent =
    `${done} de ${all} itens concluídos`;

  $("remaining-count").textContent =
    all === done
      ? "Tudo concluído! 💚"
      : `${all - done} ${all - done === 1 ? "item pendente" : "itens pendentes"}`;
}

function renderTabs() {
  tabs.innerHTML = "";

  categories.forEach(category => {
    const button = document.createElement("button");

    button.type = "button";

    button.className =
      `category-tab${category.id === activeCategory ? " active" : ""}`;

    button.textContent = `${category.icon} ${category.name}`;

    button.addEventListener("click", () => {
      activeCategory = category.id;
      render();
    });

    tabs.appendChild(button);
  });
}

// ==========================================
// LISTA DE ITENS
// ==========================================

function renderList() {
  const category = categories.find(item => item.id === activeCategory);
  const allItems = saved[activeCategory] || [];

  const items = [...allItems].sort((a, b) => {
    if (a.done !== b.done) {
      return Number(a.done) - Number(b.done);
    }

    return a.name.localeCompare(b.name, "pt-BR", {
      sensitivity: "base"
    });
  });

  $("active-category-title").textContent = category.name;
  $("active-category-subtitle").textContent = category.subtitle;

  $("category-count").textContent =
    `${items.filter(item => item.done).length}/${items.length}`;

  list.innerHTML = "";
  $("empty-state").hidden = items.length !== 0;

  items.forEach(item => {
    const row = document.createElement("div");

    row.className = `item-row${item.done ? " done" : ""}`;

    // CHECKBOX

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.className = "item-check";
    checkbox.checked = !!item.done;

    checkbox.setAttribute(
      "aria-label",
      `Marcar ${item.name}`
    );

    checkbox.addEventListener("change", async () => {
      const previousValue = item.done;

      item.done = checkbox.checked;

      saveLocal();
      render();

      try {
        await updateCloudItem(item);
      } catch (error) {
        console.error("Erro ao atualizar item:", error);

        item.done = previousValue;

        saveLocal();
        render();

        showToast(
          "Não foi possível sincronizar a alteração.",
          "error"
        );
      }
    });

    // NOME DO ITEM

    const name = document.createElement("span");

    name.className = "item-name";
    name.textContent = item.name;

    // BOTÃO EDITAR

    const edit = document.createElement("button");

    edit.type = "button";
    edit.className = "edit-item";
    edit.textContent = "✎";
    edit.title = `Editar ${item.name}`;

    edit.setAttribute(
      "aria-label",
      `Editar ${item.name}`
    );

    edit.addEventListener("click", async () => {
      const newName = await askForItemName(item.name);

      if (newName === null) return;

      const cleanedName = newName.trim();

      if (!cleanedName) {
        showToast(
          "O nome não pode ficar vazio.",
          "error"
        );
        return;
      }

      if (normalizeName(cleanedName) === normalizeName(item.name)) {
        return;
      }

      const duplicate = saved[activeCategory].some(entry =>
        entry.id !== item.id &&
        normalizeName(entry.name) === normalizeName(cleanedName)
      );

      if (duplicate) {
        showToast(
          "Já existe um item com esse nome nesta categoria.",
          "error"
        );
        return;
      }

      const oldName = item.name;

      item.name = cleanedName;

      saveLocal();
      render();

      try {
        await renameCloudItem(item, cleanedName);

        showToast("Item atualizado com sucesso! 💚");
      } catch (error) {
        console.error("Erro ao editar item:", error);

        item.name = oldName;

        saveLocal();
        render();

        showToast(
          "Não foi possível atualizar o item na nuvem.",
          "error"
        );
      }
    });

    // BOTÃO EXCLUIR

    const remove = document.createElement("button");

    remove.type = "button";
    remove.className = "delete-item";
    remove.textContent = "×";
    remove.title = `Excluir ${item.name}`;

    remove.setAttribute(
      "aria-label",
      `Excluir ${item.name}`
    );

    remove.addEventListener("click", async () => {
      const confirmed = await confirmItemDeletion(item.name);

      if (!confirmed) return;

      const categoryId = activeCategory;
      const originalItems = [...saved[categoryId]];

      saved[categoryId] = saved[categoryId].filter(
        entry => entry.id !== item.id
      );

      saveLocal();
      render();

      try {
        await removeCloudItem(item);

        showToast("Item removido da checklist.");
      } catch (error) {
        console.error("Erro ao excluir item:", error);

        saved[categoryId] = originalItems;

        saveLocal();
        render();

        showToast(
          "Não foi possível excluir o item na nuvem.",
          "error"
        );
      }
    });

    row.append(checkbox, name, edit, remove);

    list.appendChild(row);
  });
}

function render() {
  renderTabs();
  renderList();
  updateProgress();
}

function populateSelect() {
  categorySelect.innerHTML = "";

  categories.forEach(category => {
    const option = document.createElement("option");

    option.value = category.id;
    option.textContent = category.name;

    categorySelect.appendChild(option);
  });
}

// ==========================================
// LOGIN
// ==========================================

function showAuthMessage(message, error = false) {
  $("auth-message").textContent = message;
  $("auth-message").classList.toggle("error", error);
}

function setLoggedInView(user) {
  currentUser = user;

  $("auth-section").hidden = !!user;
  $("app-content").hidden = !user;

  $("signed-in-email").textContent =
    user ? `Conectado como ${user.email}` : "";
}

// ==========================================
// SUPABASE - CARREGAR DADOS
// ==========================================

async function fetchCloudRows() {
  const { data, error } = await supabaseClient
    .from("enxoval_items")
    .select("*")
    .eq("household_id", householdId);

  if (error) throw error;

  return data || [];
}

function mapCloudRows(rows) {
  const result = Object.fromEntries(
    categories.map(category => [category.id, []])
  );

  rows.forEach(row => {
    if (!result[row.category_id]) return;

    result[row.category_id].push({
      id: row.id,
      name: row.name,
      done: !!row.done,
      is_custom: !!row.is_custom
    });
  });

  categories.forEach(category => {
    const existingNames = new Set(
      result[category.id].map(item => normalizeName(item.name))
    );

    category.items.forEach((name, index) => {
      if (!existingNames.has(normalizeName(name))) {
        result[category.id].push({
          id: null,
          name,
          done: false,
          is_custom: false,
          needsInsert: true,
          localId: `${category.id}-${index}`
        });
      }
    });
  });

  return result;
}

function rowsForInitialImport() {
  return Object.entries(saved).flatMap(([category_id, items]) =>
    items.map(item => ({
      household_id: householdId,
      category_id,
      name: item.name,
      done: !!item.done,
      is_custom: !!item.is_custom,
      created_by: currentUser.id
    }))
  );
}

async function insertMissingDefaultItems() {
  const missing = Object.entries(saved).flatMap(([category_id, items]) =>
    items
      .filter(item => item.needsInsert)
      .map(item => ({
        household_id: householdId,
        category_id,
        name: item.name,
        done: false,
        is_custom: false,
        created_by: currentUser.id
      }))
  );

  if (!missing.length) return;

  const { error } = await supabaseClient
    .from("enxoval_items")
    .insert(missing);

  if (error && error.code !== "23505") {
    throw error;
  }
}

async function loadSharedList() {
  let rows = await fetchCloudRows();

  if (rows.length === 0) {
    const initialRows = rowsForInitialImport();

    const { error } = await supabaseClient
      .from("enxoval_items")
      .insert(initialRows);

    if (error && error.code !== "23505") {
      throw error;
    }

    rows = await fetchCloudRows();
  }

  saved = mapCloudRows(rows);

  await insertMissingDefaultItems();

  rows = await fetchCloudRows();

  saved = mapCloudRows(rows);

  saveLocal();
  render();
}

// ==========================================
// SUPABASE - ALTERAÇÕES
// ==========================================

async function updateCloudItem(item) {
  if (!currentUser || !item.id) {
    throw new Error("Item não encontrado na nuvem.");
  }

  const { error } = await supabaseClient
    .from("enxoval_items")
    .update({ done: !!item.done })
    .eq("id", item.id)
    .eq("household_id", householdId);

  if (error) throw error;
}

async function renameCloudItem(item, newName) {
  if (!currentUser || !item.id) {
    throw new Error("Item não encontrado na nuvem.");
  }

  const { error } = await supabaseClient
    .from("enxoval_items")
    .update({ name: newName })
    .eq("id", item.id)
    .eq("household_id", householdId);

  if (error) throw error;
}

async function insertCloudItem(item, categoryId) {
  const { data, error } = await supabaseClient
    .from("enxoval_items")
    .insert({
      household_id: householdId,
      category_id: categoryId,
      name: item.name,
      done: !!item.done,
      is_custom: true,
      created_by: currentUser.id
    })
    .select()
    .single();

  if (error) throw error;

  item.id = data.id;

  saveLocal();
}

async function removeCloudItem(item) {
  if (!currentUser || !item.id) {
    throw new Error("Item não encontrado na nuvem.");
  }

  const { error } = await supabaseClient
    .from("enxoval_items")
    .delete()
    .eq("id", item.id)
    .eq("household_id", householdId);

  if (error) throw error;
}

// ==========================================
// ATUALIZAÇÃO EM TEMPO REAL
// ==========================================

function subscribeToChanges() {
  if (realtimeChannel) {
    supabaseClient.removeChannel(realtimeChannel);
  }

  realtimeChannel = supabaseClient
    .channel(`nosso-lar-${householdId}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "enxoval_items"
      },
      async payload => {
        if (!currentUser || syncing) return;

        const changedHousehold =
          payload.new?.household_id ||
          payload.old?.household_id;

        if (changedHousehold !== householdId) return;

        syncing = true;

        try {
          const rows = await fetchCloudRows();

          saved = mapCloudRows(rows);

          saveLocal();
          render();
        } catch (error) {
          console.error(
            "Erro na atualização em tempo real:",
            error
          );
        } finally {
          syncing = false;
        }
      }
    )
    .subscribe();
}

// ==========================================
// INICIAR SESSÃO
// ==========================================

async function startSession(user) {
  setLoggedInView(user);

  showAuthMessage(
    "Carregando a checklist compartilhada..."
  );

  const { data: member, error } = await supabaseClient
    .from("household_members")
    .select("household_id")
    .eq("user_id", user.id)
    .single();

  if (error || !member) {
    setLoggedInView(null);

    showAuthMessage(
      "Esta conta não está vinculada ao lar. Confira os membros cadastrados no Supabase.",
      true
    );

    await supabaseClient.auth.signOut();

    return;
  }

  householdId = member.household_id;

  try {
    await loadSharedList();

    subscribeToChanges();

    showAuthMessage("");
  } catch (error) {
    console.error(
      "Erro ao carregar checklist:",
      error
    );

    setLoggedInView(null);

    showAuthMessage(
      `Não foi possível carregar a lista: ${error.message}`,
      true
    );

    await supabaseClient.auth.signOut();
  }
}

// ==========================================
// EVENTOS DO LOGIN E LOGOUT
// ==========================================

$("login-form").addEventListener("submit", async event => {
  event.preventDefault();

  const button = event.submitter;

  button.disabled = true;

  showAuthMessage("Entrando...");

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email: $("login-email").value.trim(),
    password: $("login-password").value
  });

  button.disabled = false;

  if (error) {
    console.error("Erro no login:", error);

    showAuthMessage(
      `Erro: ${error.message}`,
      true
    );

    return;
  }

  await startSession(data.user);
});

$("logout-button").addEventListener("click", async () => {
  if (realtimeChannel) {
    await supabaseClient.removeChannel(realtimeChannel);

    realtimeChannel = null;
  }

  await supabaseClient.auth.signOut();

  householdId = null;

  setLoggedInView(null);

  showAuthMessage("Você saiu da sua conta.");
});

// ==========================================
// ADICIONAR ITEM
// ==========================================

$("open-add").addEventListener("click", () => {
  categorySelect.value = activeCategory;

  dialog.showModal();

  $("item-name").focus();
});

function closeDialog() {
  dialog.close();

  $("add-form").reset();
}

$("close-dialog").addEventListener("click", closeDialog);

$("cancel-add").addEventListener("click", closeDialog);

$("add-form").addEventListener("submit", async event => {
  event.preventDefault();

  const name = $("item-name").value.trim();
  const categoryId = categorySelect.value;

  if (!name) return;

  const alreadyExists = saved[categoryId].some(
    item => normalizeName(item.name) === normalizeName(name)
  );

  if (alreadyExists) {
    showToast(
      "Esse item já está nessa categoria.",
      "error"
    );

    return;
  }

  const item = {
    id: null,
    name,
    done: false,
    is_custom: true
  };

  saved[categoryId].push(item);

  activeCategory = categoryId;

  saveLocal();
  render();
  closeDialog();

  try {
    await insertCloudItem(item, categoryId);

    showToast("Item adicionado à nossa checklist! 💚");
  } catch (error) {
    console.error("Erro ao adicionar item:", error);

    saved[categoryId] = saved[categoryId].filter(
      entry => entry !== item
    );

    saveLocal();
    render();

    showToast(
      "Não foi possível salvar o novo item na nuvem. Tente novamente.",
      "error"
    );
  }
});

// ==========================================
// INICIALIZAÇÃO
// ==========================================

createFeedbackElements();

populateSelect();

saved = makeDefaultList();

saveLocal();

render();

(async function restoreSession() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    console.error(
      "Erro ao recuperar sessão:",
      error
    );

    return;
  }

  if (data.session?.user) {
    await startSession(data.session.user);
  }
})();
