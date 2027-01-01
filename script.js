function renderSaveBadge(game) {
    const normalizedSave = String(game.save || "").trim().toLowerCase();

    if (normalizedSave === "playing") {
        return '<span class="badge badge-pill badge-danger">Playing</span>';
    }

    const href = game.save.startsWith("https://") ? game.save : `${game.folder}/${game.save}`;
    return `
        <a href="${href}" target="_blank">
            <span class="badge badge-pill badge-primary">
                Download
            </span>
        </a>
    `;
}

async function loadGBA() {
    const container = document.getElementById("gba");

    try {
        const response = await fetch("gba.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const games = await response.json();

        container.innerHTML = games.map(game => `
            <div class="col col-12 col-sm-6 col-md-4 mt-3">
                <div class="card zoom">
                    <img
                        src="${game.folder}/${game.banner}"
                        class="card-img-top"
                        alt="${game.title}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${game.title}</h5>

                        <p class="card-text">
                            ${game.description}<br />
                        </p>

                        ${renderSaveBadge(game)}
                    </div>
                </div>
            </div>
        `).join("");

    } catch (error) {
        console.error("Failed to load GBA games:", error);
        container.innerHTML = `
            <div class="col-12">
                <p>Failed to load GBA games.</p>
            </div>
        `;
    }
}

async function loadNDS() {
    const container = document.getElementById("nds");

    try {
        const response = await fetch("nds.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const games = await response.json();

        container.innerHTML = games.map(game => `
            <div class="col col-12 col-sm-6 col-md-4 mt-3">
                <div class="card zoom">
                    <img
                        src="${game.folder}/${game.banner}"
                        class="card-img-top"
                        alt="${game.title}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${game.title}</h5>

                        <p class="card-text">
                            ${game.description}<br />
                        </p>

                        ${renderSaveBadge(game)}
                    </div>
                </div>
            </div>
        `).join("");

    } catch (error) {
        console.error("Failed to load NDS games:", error);
        container.innerHTML = `
            <div class="col-12">
                <p>Failed to load NDS games.</p>
            </div>
        `;
    }
}

async function load3DS() {
    const container = document.getElementById("3ds");

    try {
        const response = await fetch("3ds.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const games = await response.json();

        container.innerHTML = games.map(game => `
            <div class="col col-12 col-sm-6 col-md-4 mt-3">
                <div class="card zoom">
                    <img
                        src="${game.folder}/${game.banner}"
                        class="card-img-top"
                        alt="${game.title}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${game.title}</h5>

                        <p class="card-text">
                            ${game.description}<br />
                        </p>

                        ${renderSaveBadge(game)}
                    </div>
                </div>
            </div>
        `).join("");

    } catch (error) {
        console.error("Failed to load 3DS games:", error);
        container.innerHTML = `
            <div class="col-12">
                <p>Failed to load 3DS games.</p>
            </div>
        `;
    }
}

async function loadPC() {
    const container = document.getElementById("pc");

    try {
        const response = await fetch("pc.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const games = await response.json();

        container.innerHTML = games.map(game => {
            const imgSrc = game.folder.startsWith("https://") ? game.banner : `${game.folder}/${game.banner}`;
            const downloadHref = game.save.startsWith("https://") ? game.save : `${game.folder}/${game.save}`;
            return `
            <div class="col col-12 col-sm-6 col-md-4 mt-3">
                <div class="card zoom">
                    <img
                        src="${imgSrc}"
                        class="card-img-top"
                        alt="${game.title}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${game.title}</h5>

                        <p class="card-text">
                            ${game.description}<br />
                        </p>

                        ${renderSaveBadge({ ...game, save: game.save, folder: game.folder })}
                    </div>
                    </div>
                </div>
            </div>
        `}).join("");

    } catch (error) {
        console.error("Failed to load PC games:", error);
        container.innerHTML = `
            <div class="col-12">
                <p>Failed to load PC games.</p>
            </div>
        `;
    }
}

async function loadPort() {
    const container = document.getElementById("portmaster");

    try {
        const response = await fetch("port.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const games = await response.json();

        container.innerHTML = games.map(game => `
            <div class="col col-12 col-sm-6 col-md-4 mt-3">
                <div class="card zoom">
                    <img
                        src="${game.folder}/${game.banner}"
                        class="card-img-top"
                        alt="${game.title}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${game.title}</h5>

                        <p class="card-text">
                            ${game.description}<br />
                        </p>

                        ${game.save ? renderSaveBadge(game) : ""}
                        ${game.link ? `<span class="badge badge-pill badge-dark"><a href="${game.link}" class="text-white" target="_blank" rel="noopener noreferrer">Link</a></span>` : ""}
                    </div>
                </div>
            </div>
        `).join("");

    } catch (error) {
        console.error("Failed to load PortMaster games:", error);
        container.innerHTML = `
            <div class="col-12">
                <p>Failed to load PortMaster games.</p>
            </div>
        `;
    }
}

$( document ).ready(function() {

    $(window).on('activate.bs.scrollspy', function (e, obj) {
      // console.log(obj.relatedTarget);
      // window.location.hash = obj.relatedTarget;
    });

    $("a").on('click', function(event) {
        // Make sure this.hash has a value before overriding default behavior
        if (this.hash !== "") {
        // Prevent default anchor click behavior
        event.preventDefault();

        // Store hash
        var hash = this.hash;

        offset = -80

        $('html, body').animate({
            scrollTop: ($(hash).offset().top + offset)
        }, 1000, function(){
            // Add hash (#) to URL when done scrolling (default click behavior)
            // window.location.hash = hash;
        });
        }
    });
});

document.addEventListener("DOMContentLoaded", loadGBA);
document.addEventListener("DOMContentLoaded", loadNDS);
document.addEventListener("DOMContentLoaded", load3DS);
document.addEventListener("DOMContentLoaded", loadPC);
document.addEventListener("DOMContentLoaded", loadPort);
