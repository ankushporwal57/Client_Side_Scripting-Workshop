let age = 15; 
let hasParentalConsent = true; 
let canAttend = (age >= 18) || (age >= 13 && hasParentalConsent); 
if (canAttend) { 
    console.log("User can attend the concert."); 
} else { 
    console.log("User cannot attend the concert."); 
}