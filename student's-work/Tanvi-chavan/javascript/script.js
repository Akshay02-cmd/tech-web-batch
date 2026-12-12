const person = {
    name: "Tanvi Chavan",
    age: 20,
    city: "Nashik, Jatra hotel",
    emailId: "tanvic@gmail.com",
    mobile: "1234567890",
    hobbies: ["listening music", "Travelling", "Editing"],
    college: "MCOERC",
    degree: "T.E",
    branch: "Computer"
};

console.log(`My name is ${person.name}. I am ${person.age} years old. I live in ${person.city}. My email id is ${person.emailId} and my mobile number is ${person.mobile}. My hobbies are ${person.hobbies.join(", ")}. I am studying in ${person.college} and pursuing ${person.degree} in ${person.branch}.`);