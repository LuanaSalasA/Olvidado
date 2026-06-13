const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin'); // <-- 1. Importamos el plugin

module.exports = {
  entry: {
    app: './js/app.js',
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    clean: true,
    filename: 'js/app.js', 
  },
  plugins: [
    
    new HtmlWebpackPlugin({
      template: './index.html',
      filename: 'index.html',
      inject: true 
    }),
    
    new HtmlWebpackPlugin({
      template: './game.html',
      filename: 'game.html',
      inject: true
    })
  ]
};