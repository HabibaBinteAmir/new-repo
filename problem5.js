function resultReport(marks) {
    
    if (!Array.isArray(marks)) {
        return "Invalid";
    }
    
    if (marks.length === 0) {
        return {
            finalScore: 0,
            pass: 0,
            fail: 0
        };
    }
    
    let total = 0;
    let pass = 0;
    let fail = 0;
    
    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
        
        if (marks[i] >= 40) {
            pass++;
        } else {
            fail++;
        }
    }
    

    const average = total / marks.length;
    const finalScore = Math.round(average);
    
    return {
        finalScore: finalScore,
        pass: pass,
        fail: fail
    };
}