async function openPage(event, file = "about.md") {
    event.preventDefault();

    try {
        const response = await fetch("content/" + file);

        if (!response.ok) {
            throw new Error("Cannot load page");
        }

        const markdown = await response.text();

        document.getElementById("page-content")
            .innerHTML = marked.parse(markdown);

        document.getElementById("book")
            .classList.add("flipped");

    } catch (error) {
        console.error(error);
        alert("页面加载失败" + error.message);
    }
}

function closePage() {
    document.getElementById("book")
        .classList.remove("flipped");
}