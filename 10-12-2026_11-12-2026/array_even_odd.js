let arr = [1, 6, 77, 8, 20, 43]

arr.forEach(a => {
    if (a%2 == 0)
        console.log(`${a} is even`);
    else
        console.log(`${a} is odd`);
})