//  统一响应中间件
module.exports = (req, res, next) => {
  /**
   * 成功响应
   * @param {any} data 响应数据，默认空对象
   * @param {string} message 提示语，默认"操作成功"
   * @param {number} code 业务状态码，默认200
   */
  res.success = (data = {}, message = '操作成功', code = 200) => {
    res.status(200).json({
      success: true,
      code,
      message,
      data,
    })
  }

  /**
   * 失败响应
   * @param {string} message 错误提示语，默认"操作失败"
   * @param {number} code 业务状态码，默认500
   * @param {any} data 附加错误数据，默认空对象
   */
  res.fail = (message = '操作失败', code = 500, data = {}) => {
    // 自动匹配HTTP状态码（社区通用的RESTful规范映射）
    const httpStatus = [400, 401, 403, 404, 409, 422].includes(code)
      ? code
      : 500
    res.status(httpStatus).json({
      success: false,
      code,
      message,
      data,
    })
  }

  next()
}
