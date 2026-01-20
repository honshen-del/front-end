
const webpack = require('webpack');
const path = require('path');
const globalVars = require('./src/styles/var.js');
process.env.VUE_APP_VERSION = require('./package.json').version
process.env.VUE_APP_BUID_DATE = new Date();

module.exports = {
  devServer: {
    port: 9012,
    client: {
      overlay: false
    },
    proxy: {
      '^/api': {
        target: 'https://dz.9e.gs/api',
        pathRewrite: {'^/api': ''},
		// 详细日志
		logLevel: 'debug',
		onProxyReq: (proxyReq, req, res) => {
		  console.log('🚀 代理请求详情:', {
		    时间: new Date().toISOString(),
		    方法: req.method,
		    原路径: req.originalUrl,
		    代理路径: proxyReq.path,
		    请求头: req.headers
		  });
		},
		onProxyRes: (proxyRes, req, res) => {
		  console.log('📨 代理响应:', {
		    状态码: proxyRes.statusCode,
		    状态消息: proxyRes.statusMessage,
		    路径: req.originalUrl
		  });
		},
		onError: (err, req, res) => {
		  console.error('💥 代理错误:', err);
		}
      },
      '^/file': {
        target: 'https://dz.9e.gs/api',
      }
    }
  },
  configureWebpack: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src/'),
        '@components': path.resolve(__dirname, 'src/components'),
        '@js': path.resolve(__dirname, 'src/js'),
        '@api': path.resolve(__dirname, 'src/api'),
		'ele-admin-plus': path.resolve(__dirname, 'src/components/ele-admin'),
      }
    },
    plugins: [
      new webpack.ProvidePlugin({
        'HeyUI': 'heyui',
        'HeyUtils': 'hey-utils',
        'G': 'hey-global',
        'Api': [path.resolve(__dirname, 'src/api'), 'default'],
        'Ajax': [path.resolve(__dirname, 'src/js/common/ajax.js'), 'default'],
      })
    ]
  },
  chainWebpack: (config) => {
    config.plugin('define').tap((definitions) => {
      Object.assign(definitions[0], {
        __VUE_OPTIONS_API__: 'true',
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false'
      })
      return definitions
    })
  },
  css: {
    loaderOptions: {
      less: {
        globalVars
      },
	  scss: {
	    additionalData: `@use "@/styles/variables.scss" as *;`,
	    sassOptions: {
	      silenceDeprecations: ['legacy-js-api']
	    }
	  }
    }
  },
  pluginOptions: {
    windicss: {
      root: './src'
    }
  }
}
