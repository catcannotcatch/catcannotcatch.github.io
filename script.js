WaCleanerBttn.onclick = () => {
    const input = prompt("Enter your text:");
    const regex = prompt("Enter regex pattern:\n\\[.*?~~: , \\*|\"|', \\[.*\\]");
    const output = input.replaceAll(new RegExp(regex, "g"), "");
    prompt("",output);
};
