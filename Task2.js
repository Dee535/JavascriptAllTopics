const readline=require("readline");
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout,
});
rl.question("Enter your age:",function(age)
{
     age=Number(age);

     rl.question("Enter your gender(male/female): ",function(gender){
        gender=gender.toLowerCase();

        if(age < 18)
        {
            console.log("You can't apply for loksewa exam below 18...");
        }
        else if(gender == "male")
        {
            if(age >=18 && age <= 35)
            {
                console.log("Men can apply for loksewa exam between 18 and 35 years...");
            }
            else
            {
                console.log("Men can't apply for loksewa exam above 35 years...");
            }

        }
        else if(gender == "female")
        {
            if(age >=18 && age <=40)
            {
                  console.log("Women can apply for loksewa exam between 18 and 40 years...");
            }
            else
            {
                console.log("Women can't apply for loksewa exam above 40 years....");
            }
        }
        else
        {
            console.log("Invalid gender...");
        }
     })
});