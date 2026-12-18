const longestValidParentheses = s => {
    const f = [0, 0], b = [0, 0];
    let res = 0;

    for (let i = 0; i < s.length; i++) {
        f[s.charCodeAt(i) & 1]++;
        if (f[0] === f[1]) res = Math.max(res, f[1] << 1);
        if (f[0] < f[1]) f[0] = f[1] = 0;

        b[s.at(~i).charCodeAt(0) & 1]++;
        if (b[0] === b[1]) res = Math.max(res, b[1] << 1);
        if (b[0] > b[1]) b[0] = b[1] = 0;
    }

    return res;
};