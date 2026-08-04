export const getFactorial = (n : number) : number => {
    if(n == 0 || n == 1) {
        return 1;
    }
    return n * getFactorial(n-1);
}