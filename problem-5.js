    function analyzeText(str) {
        if (typeof str === 'string') {
            let allWords = str.split(" ");
            let maxWord = "";
            for (const word of allWords) {
                if (word.length > maxWord.length) {
                    maxWord = word;
                }

            }
            let lengths = str.split(" ").join("").length;
            return {
                longwords: maxWord,
                token: lengths
            };

        }
        else {
            return "Invalid";
        }
    }

const finalSummery = analyzeText("i love take");
console.log(finalSummery);

