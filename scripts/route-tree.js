/* 打印 expo-router 路由树与每个 layout 的 initialRouteName，用于本地校验初始路由是否命中 */
const fs = require('fs');
const path = require('path');
const req = require('module').createRequire(path.join(__dirname, '..', 'noop.js'));
const { getRoutes } = req('expo-router/build/getRoutesCore.js');

const base = path.join(__dirname, '..', 'app');
const keys = [];
(function scan(dir, prefix) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) scan(full, prefix + '/' + entry.name);
    else if (/\.(t|j)sx?$/.test(entry.name)) keys.push(prefix + '/' + entry.name);
  }
})(base, '');

const mods = {};
for (const key of keys) {
  const ctxKey = './' + key;
  try {
    mods[ctxKey] = require(path.join(base, key));
  } catch {
    mods[ctxKey] = { default: () => null };
  }
}

const ctx = (key) => mods[key];
ctx.keys = () => keys.map((k) => './' + k);

const root = getRoutes(ctx, {
  origin: 'app',
  getSystemRoute: ({ route, type }) => ({
    type,
    route,
    contextKey: './__system__' + route,
    generated: true,
    dynamic: null,
    children: [],
    loadRoute: () => ({ default: () => null }),
  }),
});

const lines = [];
(function walk(node, depth) {
  if (!node) return;
  lines.push(
    '  '.repeat(depth) +
      node.route +
      (node.initialRouteName ? `   [initialRouteName=${node.initialRouteName}]` : '   [NO ANCHOR]'),
  );
  for (const child of node.children || []) walk(child, depth + 1);
})(root, 0);
console.log(lines.join('\n'));