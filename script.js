WaCleanerBttn.onclick = () => {
    const input = prompt("Enter your text:");
    const regexpatterns = ["\\[.*~~: ",`\\*|\\"|'`,"\\[.*\\]"];
    const regexquery = prompt("0 WA 1 TTS 2 Wiki ");
    let regexpattern= regexpatterns[regexquery];
    const output = input.replaceAll(new RegExp(regexpattern, "g"), "");
    prompt("",output);
};
