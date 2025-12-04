type Username = {
    name?: string;
    age: '20';
    email: string;
    greeting: () => void;
    birthDate?: string;
}

const userName: Username = {
    name: 'Jane Doe',
    age: '20',
    email: 'janedoe20@gmail.com',
    greeting() {
        console.log('hello');
        }
};

console.log(userName.name);
console.log(userName.age);
console.log(userName.email);
userName.greeting();

userName.birthDate = '2000-12-12';

const userPRofile: any = {};
console.log(userPRofile.name?.age?.lastName)

const profile = {
    fullName: {
        firstName: 'Jane',
        lastName: 'Doe',
    },
    password: 'janedoe1212',
    email: 'janedoe20@gmail.com',
};
profile?.fullName?.firstName

const student = {
    fullName: {
        firstName: 'Jane',
        lastName: 'Doe',
    },
    password: 'janedoe1212',
    email: 'janedoe20@gmail.com',
};
console.log(Object.keys(student));
console.log(Object.keys(student?.fullName));

const arrFruits = ['semangka', 'apel', 'jeruk'];
arrFruits.push('Mangga');
arrFruits[0] = 'Durian';

let text = 'lorem ipsum ...';
text = text += 'hello';
console.log(text);

let herName = 'Jane Doe';
let newName = herName;
newName = 'Doe Jane';

console.log(herName);
console.log(newName);

let cars = ['Honda', 'Wuling'];
let newCars = cars;
newCars.push('Suzuki');

console.log(cars);
console.log(newCars)