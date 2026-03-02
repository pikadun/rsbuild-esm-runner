import hello from 'esm-pkg';

// 如果 asModule 有 bug，hello 会是 { default: [Function], name: 'esm-pkg' }
// 而不是 [Function hello]
console.log('typeof hello:', typeof hello);
console.log('hello:', hello);

export default {
  result: typeof hello === 'function' ? hello() : `BUG: hello is ${typeof hello}`,
};
