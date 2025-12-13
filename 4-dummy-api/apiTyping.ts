import axios from 'axios';

enum Genders {
    'male',
    'female'
}

interface Hair {
    color: string;
    type: 'Curly' | 'Straight' | 'Wavy' | 'Kinky';
}
interface Address {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    coordinates: {
        lat: number;
        lng: number;
    },
    country: string;
}

interface Bank {
    cardExpire: string;
    cardNumber: string;
    cardType: string;
    currency: string;
    iban: string;
}

interface Company {
    department: string;
    name: string;
    title: string;
    address: Address;
}

interface UserCrypto {
    coin: string;
    wallet: string;
    network: string;
}

interface DummyUser {
    id: number;
    firstName: string;
    lastName: string;
    maidenName: string;
    age: number;
    gender: Genders;
    phone: string;
    username: string;
    password: string;
    birthDate: string;
    image: string;
    bloodGroup: string;
    height: number;
    weight: number;
    hair: Hair;
    ip: string;
    address: Address;
    macAddress: string;
    university: string;
    bank: Bank;
    company: Company;
    ein: string;
    ssn: string;
    userAgent: string;
    crypto: UserCrypto;
    role: string;
}

const makeRequest = async (): Promise<any> => {
    try {
        const result = await axios.get('https://dummyjson.com/users');
        if(!result.data) throw new Error('No data in request');
        const dummyUsers: DummyUser[] = result.data;
        console.log(dummyUsers);
    } catch (error) {
        if(error instanceof Error) console.log(error.message) 
        else console.log(`Unnown Error: ${JSON.stringify(error)}`);
    }
}
makeRequest();
module.exports = {
    makeRequest
} 