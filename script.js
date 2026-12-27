const MIN_CARDS = 2;
const MAX_CARDS = 6;

async function loadProjects() {
    const container = document.querySelector("#proj-container");
    const template = document.querySelector("#proj-template");

    function addCard(p = {}) {
        const card = template.content.cloneNode(true);

        if (p.link) card.querySelector(".proj").href = p.link;

        const img = card.querySelector(".proj-image");
        img.src = p.image ?? "images/placeholder.png";

        container.appendChild(card);
    }

    let projects = [];
    try {
        const res = await fetch("data/projects.json");
        if (!res.ok) throw new Error(res.status);
        projects = await res.json();
    } catch (err) {
        console.error(err);
    }

    projects = projects.slice(0, MAX_CARDS);
    const total = Math.max(projects.length, MIN_CARDS);

    for (let i = 0; i < total; i++) {
        addCard(projects[i]);
    }
}

loadProjects();
