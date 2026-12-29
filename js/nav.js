(async () => {
    const mount = document.querySelector("#nav-mount");
    const res = await fetch("/partials/nav.html");
    if (res.ok) mount.innerHTML = await res.text();
})();
