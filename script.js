let fileSystem = JSON.parse(localStorage.getItem("fs")) || {
    name: "Main Page",
    folders: [],
    files: []
};

let currentFolder = fileSystem;
let history = [];
let updateMode = false;

/* ===== UPDATE MODE ===== */
function toggleUpdate() {
    updateMode = !updateMode;
    render();
}

/* ===== SAVE ===== */
function saveData() {
    localStorage.setItem("fs", JSON.stringify(fileSystem));
    alert("Saved successfully!");
}

/* ===== NAVIGATION ===== */
function openFolder(i) {
    history.push(currentFolder);
    currentFolder = currentFolder.folders[i];
    render();
}

function goBack() {
    if (!history.length) return;
    currentFolder = history.pop();
    render();
}

/* ===== FOLDERS ===== */
function createFolder() {
    let name = prompt("Folder name:");
    if (!name) return;
    currentFolder.folders.push({ name, folders: [], files: [] });
    render();
}

function deleteFolder(i) {
    currentFolder.folders.splice(i, 1);
    render();
}

function addFolderAfter(i) {
    let name = prompt("Folder name:");
    if (!name) return;
    currentFolder.folders.splice(i + 1, 0, { name, folders: [], files: [] });
    render();
}

/* ===== FILES ===== */
function createFile() {
    let name = prompt("Product name:");
    let cost = prompt("Cost price:");
    let sell = prompt("Selling price:");
    if (!name || !cost || !sell) return;
    currentFolder.files.push({ name, cost, sell });
    render();
}

function deleteFile(i) {
    currentFolder.files.splice(i, 1);
    render();
}

function addFileAfter(i) {
    let name = prompt("Product name:");
    let cost = prompt("Cost price:");
    let sell = prompt("Selling price:");
    if (!name || !cost || !sell) return;
    currentFolder.files.splice(i + 1, 0, { name, cost, sell });
    render();
}

/* ===== PRODUCT UPGRADE ===== */
function upgradeProduct(i) {
    currentFolder.files[i].upgrading = true;
    render();
}

function saveUpgrade(i) {
    currentFolder.files[i].cost = document.getElementById(`cp-${i}`).value;
    currentFolder.files[i].sell = document.getElementById(`sp-${i}`).value;
    delete currentFolder.files[i].upgrading;
    render();
}

function cancelUpgrade(i) {
    delete currentFolder.files[i].upgrading;
    render();
}

/* ===== ESTIMATION DATA TRANSFER ===== */
function addToEstimation(name, sell) {
    let list = JSON.parse(localStorage.getItem("estimation")) || [];
    list.push({ name, sell: parseFloat(sell) });
    localStorage.setItem("estimation", JSON.stringify(list));
}

function openEstimation() {
    window.location.href = "estimation.html";
}

/* ===== RENDER ===== */
function render() {
    document.getElementById("path").innerText = currentFolder.name;

    let fc = document.getElementById("folderContainer");
    fc.innerHTML = "";

    currentFolder.folders.forEach((f, i) => {
        let wrap = document.createElement("div");
        wrap.className = "folder-wrapper";

        let box = document.createElement("div");
        box.className = "folder-box";
        box.innerText = "📁 " + f.name;
        box.onclick = () => openFolder(i);

        let act = document.createElement("action-box");
        if (updateMode) {
            act.innerHTML = `
                <button class="del" onclick="event.stopPropagation();deleteFolder(${i})">✖</button>
                <button class="add" onclick="event.stopPropagation();addFolderAfter(${i})">＋</button>
            `;
        }

        wrap.appendChild(box);
        wrap.appendChild(act);
        fc.appendChild(wrap);
    });

    let tb = document.getElementById("productTable");
    tb.innerHTML = "";

    currentFolder.files.forEach((f, i) => {
        let tr = document.createElement("tr");

        if (f.upgrading) {
            tr.innerHTML = `
                <td>${f.name}</td>
                <td><input id="cp-${i}" value="${f.cost}"></td>
                <td><input id="sp-${i}" value="${f.sell}"></td>
                <td>
                    <button onclick="saveUpgrade(${i})">💾</button>
                    <button onclick="cancelUpgrade(${i})">❌</button>
                </td>
            `;
        } else {
            tr.innerHTML = `
                <td style="cursor:pointer;color:#4a90e2"
                    onclick="addToEstimation('${f.name}', ${f.sell})">
                    ${f.name}
                </td>
                <td>${f.cost}</td>
                <td>${f.sell}</td>
                <td>
                    ${updateMode
                        ? `<button class="del" onclick="deleteFile(${i})">✖</button>
                           <button class="add" onclick="addFileAfter(${i})">＋</button>`
                        : `<button onclick="upgradeProduct(${i})">⬆ Upgrade</button>`}
                </td>
            `;
        }

        tb.appendChild(tr);
    });
}

render();
