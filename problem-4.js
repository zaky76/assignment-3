function gonoVote(array) {
    if (Array.isArray(array)) {

        let countGonoVoteHa = 0;
        let countGonoVoteNa = 0;

        for(const vote of array){
            if(vote == 'ha'){
                countGonoVoteHa++;
            }
            else if(vote == 'na') {
                countGonoVoteNa++;
            }
        }

        if(countGonoVoteHa > countGonoVoteNa){
            return true;
        }
        else if(countGonoVoteHa == countGonoVoteNa){
            return "equal";
        }
        else{
            return false;
        }

    }
    else {
        return "Invalid";
    }
}

const finalGonoVote = gonoVote(12345);
console.log(finalGonoVote); 


