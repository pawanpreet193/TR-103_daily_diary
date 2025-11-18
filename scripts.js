function searchDiary() {
    let input = document.getElementById("search").value.toLowerCase();
    let entries = document.getElementsByClassName("entry");

    for (let i = 0; i < entries.length; i++) {
        let text = entries[i].innerText.toLowerCase();
        entries[i].style.display = text.includes(input) ? "block" : "none";
    }
}
