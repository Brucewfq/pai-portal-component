const path = require('path')
const { VueLoaderPlugin } = require('vue-loader')

const isProduction = process.env.NODE_ENV === 'production'

module.exports = {
  mode: isProduction ? 'production' : 'development',
  // 生产构建输出组件库；开发环境编译 demo 页面，便于本地预览
  entry: isProduction ? './src/index.js' : './demo/index.js',
  output: {
    path: path.resolve(__dirname, './dist'),
    publicPath: '/dist/',
    filename: isProduction ? 'pai-portal-component.js' : 'demo.js',
    // 输出 UMD 包：name / type / umdNamedDefine 都收在 library 对象里（webpack 5 写法）
    library: {
      name: 'pai-portal-component',
      type: 'umd',
      umdNamedDefine: true
    },
    globalObject: 'this'
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          'vue-style-loader',
          { loader: 'css-loader', options: { esModule: false } }
        ]
      },
      {
        test: /\.scss$/,
        use: [
          'vue-style-loader',
          { loader: 'css-loader', options: { esModule: false } },
          { loader: 'sass-loader', options: { implementation: require('sass') } }
        ]
      },
      {
        test: /\.sass$/,
        use: [
          'vue-style-loader',
          { loader: 'css-loader', options: { esModule: false } },
          {
            loader: 'sass-loader',
            options: {
              implementation: require('sass'),
              sassOptions: { indentedSyntax: true }
            }
          }
        ]
      },
      {
        test: /\.vue$/,
        loader: 'vue-loader'
      },
      {
        test: /\.js$/,
        loader: 'babel-loader',
        exclude: /node_modules/
      },
      {
        test: /\.(png|jpg|gif|svg)$/,
        loader: 'file-loader',
        options: {
          name: '[name].[ext]?[hash]'
        }
      },
      {
        // element-ui 主题字体
        test: /\.(woff2?|eot|ttf|otf)$/,
        type: 'asset/resource'
      }
    ]
  },
  plugins: [
    new VueLoaderPlugin()
  ],
  resolve: {
    alias: {
      // 源码内使用 @/xxx 引用 src 下的模块
      '@': path.resolve(__dirname, 'src'),
      'vue$': 'vue/dist/vue.esm.js'
    },
    extensions: ['.js', '.vue', '.json']
  },
  devServer: {
    static: {
      directory: path.resolve(__dirname, 'public')
    },
    historyApiFallback: true,
    hot: true,
    open: true,
    client: {
      // 只把真正的错误盖在页面上，warning 仅输出到控制台
      overlay: { errors: true, warnings: false }
    }
  },
  performance: {
    hints: false
  },
  devtool: isProduction ? 'source-map' : 'eval-source-map'
}
