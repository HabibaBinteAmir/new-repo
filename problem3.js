const team1 ={ name: "Germany", foul: 12, cardY: 0, cardR: 0 }

const team2={ name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
function bestTeam(player1 , player2) {
    let team1_score =player1.foul +player1.cardY + player1.cardR; 
    let team2_score =player2.foul +player2.cardY + player2.cardR;
    
    if (typeof player1 === 'object' && typeof player2 ==='object' ) {
         if( team1_score > team2_score){
            return player1.name;
        }
        else if ( team2_score > team1_score) {
            return player2.name;
        }
        else if(team1_score === team2_score) {
            return "tie";
        }
    }
    else  {
        return "invalid";
    }
    
}
let result = bestTeam(team1,team2);
console.log(result);
