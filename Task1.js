const readline=require("readline");
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout,
});
rl.question("Enter your age : ",function(age)
{
    age=Number(age);
    
   if(age <=18)
   {
    console.log("You can't fight in loksewa exam...");
   }
   else if(age > 18 && age <=35 )
   {
    console.log("Men can fight in loksewa exam between 18 years to 35 years...");
   }
   else if(age > 35 && age <=40)
   {
        console.log("Women can fight in loksewa exam betweem 18 years to  40 years....");
   }
   else{
        console.log("Noone can fight in loksewa exam above 40 years...");
   }
rl.close();
});

