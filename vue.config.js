const webpack = require('webpack');
const fs = require('fs');

const pkg = JSON.parse(fs.readFileSync('./package.json'));
const spineVersion = pkg.dependencies['pixi-spine'] || '1.6.2';

module.exports = {
  productionSourceMap: true,
  configureWebpack: {
    plugins: [
      new webpack.DefinePlugin({
        PIXI_SPINE_VERSION: JSON.stringify(spineVersion),
      }),
      new webpack.ProvidePlugin({
        PIXI: 'pixi.js',
      }),
    ],
  },
  publicPath: './',
};
