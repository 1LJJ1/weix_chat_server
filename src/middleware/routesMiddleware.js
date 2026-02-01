// 统一路由注册中间件
module.exports = app => {
  const routesConfig = [{ path: '/api', file: '../routes/user/userRoute.js' }]
  routesConfig.forEach(({ path, file, middleware = [] }) => {
    const router = require(file)
    app.use(path, ...middleware, router)
  })
}
