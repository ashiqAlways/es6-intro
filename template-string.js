// const  poem = 'amm pata jora jora
// marbo chabuk chorbo ghora'

// const  poem = 'amm pata jora jora \n'+
// 'marbo chabuk chorbo ghora \n'+
// 'ore bubu sore dara'


const poem = `Amm pata jora jora 
marbo chabuk chorbo ghora
ore bubu sore dara
asche amar pagla ghora`;
// console.log(poem);


function sum (num1, num2){
    const result = num1 + num2;
    // const output = 'sum of ' + num1 + ' and ' + num2 + ' is equal to ' + result;

    const output = `sum of ${num1} and ${num2} is equal to ${result}`;
    console.log(output);
}

sum(7, 5)


// 

const price = 100;
const discountedPrice = `Discounted Price of ${price} after 20% discount ${price * 0.8} TK`
console.log(discountedPrice);