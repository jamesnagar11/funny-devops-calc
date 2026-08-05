export const getFactorial = (n : number) : number => {
    if(n == 0 || n == 1) {
        return 1;
    }
    return n * getFactorial(n-1);
}

export const getFib = (n: number) : number => {
    if(n == 0 || n == 1) return n;
    return getFib(n-1) + getFib(n-2);
}

export const getFibO = (n: number) : number => {
    if(n == 0 || n == 1) return n;
    let a: number = 0, b: number = 1;
    for(let i=2; i<=n; i++) {
        let temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}