const MOD: number = 1000000007;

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
        let temp = (a + b)%MOD;
        a = b;
        b = temp;
    }
    return b;
}

export const getFibMatrixExp = (n: number) : number => {
    if(n == 0 || n == 1) return n;
    let T = [
        [1,1],
        [1,0]
    ];
    const A = [
        [1],
        [0]
    ];

    T = pow(T, n-1);
    const B: number[][] = multiply(T, A);
    const row = B[0];
    if(row && row.length > 0) {
        const num: number | undefined = row[0];
        if(num) {
            return num;
        }
        else {
            return -1;
        }
    }
    else {
        return -1;
    }
}

const pow = (
  A: readonly (readonly number[])[], 
  e: number
): number[][] => {
  const n = A.length;
  const m = A[0]?.length || n; 

  if (e === 0) {
    const matrix: number[][] = Array.from({ length: n }, () => Array(m).fill(0));
    
    for (let i = 0; i < n; i++) {
      const row = matrix[i];
      if (row && i < m) {
        row[i] = 1;
      }
    }
    return matrix;
  }

  let half: number[][] = pow(A, Math.floor(e / 2));
  half = multiply(half, half);
  
  if (e % 2 === 1) {
    half = multiply(half, A);
  }
  
  return half;
};

const multiply = (
  A: readonly (readonly number[])[], 
  B: readonly (readonly number[])[]
): number[][] => {
  const n = A.length;
  const m = B[0]?.length || 0;
  const l = A[0]?.length || 0;

  if (!n || !m || !l) {
    return [];
  }
    
  const matrix: number[][] = Array.from({ length: n }, () => Array(m).fill(0));
  
  const bigMod = BigInt(MOD);

  for (let i = 0; i < n; i++) {
    const rowA = A[i];
    if (!rowA) continue; 

    for (let j = 0; j < m; j++) {
      let sum = 0n;

      for (let k = 0; k < l; k++) {
        const rowB = B[k];
        if (!rowB) continue;

        const valA = rowA[k];
        const valB = rowB[j];

        if (typeof valA === 'number' && typeof valB === 'number') {
          sum = (sum + (BigInt(valA) * BigInt(valB))%bigMod) % bigMod;
        }
      }
      
      const targetRow = matrix[i];
      if (targetRow) {
        targetRow[j] = Number(sum); 
      }
    }
  }

  return matrix;
};