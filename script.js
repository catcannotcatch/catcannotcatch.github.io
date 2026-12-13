WaCleanerBttn.onclick = () => {
    const input = prompt("Enter your text:");
    const regexpatterns = ["\\[.*~~: ",`\\*|\\"|'`,"\\[.*\\]","\\'|\\*|\\"|---|\\[.*\\] Meta AI: "];
    const regexquery = prompt("0 WA 1 TTS 2 Wiki 3 TTS");
    let regexpattern= regexpatterns[regexquery];
    const output = input.replaceAll(new RegExp(regexpattern, "g"), "");
    prompt("",output);
};
