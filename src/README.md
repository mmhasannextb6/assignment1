Question. What are some differences between interfaces and types in TypeScript?


Ans: We can define types in typescript in two types , One is type declaration, another is interfaces declaration. 
types and interfaces have some differences, like folows:-

Answer. type is a keyword in TypeScript that we can use to define the shape of data. The basic types in TypeScript include:

String
Boolean
Number
Array
Tuple
Enum
in the other way, 


In TypeScript, an interface defines a contract that an object must adhere to. Below is an example:

interface Person { 
    name: string; 
    age: number
}

2. Primitive types are inbuilt types in TypeScripts. They include number, string, boolean, null, and undefined types. But, we can’t use an interface to alias a primitive type. The interface can only be used for an object type.

3. Union type can only be defined using type. There is no equivalent to a union type in an interface.


// Question: What is the use of the keyof keyword in TypeScript? Provide an example.
Answer:
Key of keyof keyWord in typescript: 
    TypeScript keyof keyword is an object type operator which generates a union type of string and numerical literal types from the keys of an existing object type. It takes a passed reference object type and creates a union from its keys.

    Example: 
    type TPerson = {
        name: string;
        email: string;
    }

    type kofPersons = keyof TPerson; // Equivalent to: "name" | "email" 