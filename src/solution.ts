//
const formatValue=(value:number|string|boolean)=>{
if(typeof value==='number'){
    return (value * 10)
}else if(typeof value === 'string'){
    return value.toUpperCase()
}else if(typeof value==='boolean'){
    return !value
}
}


//
const getLength=(value:string | any[])=>{
if(typeof value === 'string'){
  return  value.length;
}else if( Array.isArray(value)){
return value.length
}
}


//
class Person {
    name:string;
    age:number;
    constructor(name:string, age:number){
        this.name = name
        this.age = age
    }
    getDetails(){
        return `Name: ${this.name}, Age: ${this.age} `
    }
}



//
const items = {
    title:String,
    rating:Number
}
const filterByRating=(items:any[])=>{
return items.filter((items=>items.rating>=4))
}

//
type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

function filterActiveUsers(users: User[]): User[] {
  return users.filter((user) => user.isActive === true);
}

//

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book): void {
  const availability = book.isAvailable ? "Yes" : "No";



  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
  );
}

//
function getUniqueValues(arr1: any[], arr2: any[]): (number | string)[] {
    const result: (number | string)[] = [];

    // Helper function to check if a value exists in an array without built-ins
    function exists(array: (number | string)[], value: number | string): boolean {
        for (let i = 0; i < array.length; i++) {
            if (array[i] === value) {
                return true;
            }
        }
        return false;
    }

    // Add values from arr1 if not already in result
    for (let i = 0; i < arr1.length; i++) {
        if (!exists(result, arr1[i])) {
            result[result.length] = arr1[i];
        }
    }

    // Add values from arr2 if not already in result
    for (let i = 0; i < arr2.length; i++) {
        if (!exists(result, arr2[i])) {
            result[result.length] = arr2[i];
        }
    }

    return result;
}



//8
type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number; 
};

function calculateTotalPrice(products: Product[]): number {
  return products.map(product => {
      const { price, quantity, discount = 0 } = product;
      const totalDiscounts = 1 - discount / 100;
      const totalPrice = price * quantity * totalDiscounts;

      return totalPrice;
    })
    .reduce((sum, value) => sum + value, 0);
}

