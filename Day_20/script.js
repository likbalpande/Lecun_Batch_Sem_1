function add(a, b) {
    const ans = a + b;
    return ans;
}

function mul(a, b) {
    const ans = a * b;
    return ans;
}

// task: function that checks is any of the given arguments is even,
// if it is then return "Yes" else "No"
function checkEven(a, b) {
    if (a % 2 == 0 || b % 2 == 0) {
        return "Yes";
    } else {
        return "No";
    }
}

function calculate(x, y, z) {
    const res = z(x, y);
    console.log(res);
}

const m = 11;
const n = 21;

calculate(m, n, checkEven);
