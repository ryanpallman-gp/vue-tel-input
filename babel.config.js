const noPolyfill = process.env.NO_POLYFILL === 'true';

const presetOptions = {};

if (noPolyfill) {
  presetOptions.useBuiltIns = false;
} else {
  presetOptions.useBuiltIns = 'usage';
  presetOptions.corejs = { version: 3, proposals: true };
}

if (process.env.MODERN) {
  presetOptions.exclude = ['transform-async-to-generator', 'transform-regenerator'];
}

module.exports = {
  presets: [
    [
      '@vue/cli-plugin-babel/preset',
      presetOptions,
    ],
  ],
};
