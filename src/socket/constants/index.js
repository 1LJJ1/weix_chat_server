// 全局事件枚举（主事件)
const SOCKET_EVENT = {
  CONTACT_SYNC: 'contact:sync', // 联系人数据同步（增删改 / 设置）
  CONV_SYNC: 'conv:sync', // 会话数据同步（增删改 / 置顶 / 未读数变更）
  MSG_RECEIVE: 'msg:receive',
  FRIEND_NOTIFY: 'friend:notify',
  USER_STATUS: 'user:status',
}

//细分类型枚举（type 字段）
const EVENT_TYPE = {
  // 联系人模块
  CONTACT: {
    UPDATE_LIST: 'CONTACT_LIST_UPDATE', // 联系人列表更新（增删改）
    UPDATE: 'CONTACT_UPDATE', // 联系人信息更新
    SETTING: 'CONTACT_SETTING', // 备注/置顶/免打扰
    ADD: 'CONTACT_ADD', // 新增联系人
    DELETE: 'CONTACT_DELETE', // 删除联系人
  },
  // 会话模块
  CONVERSATION: {
    UPDATE: 'CONV_UPDATE', // 会话更新
    UNREAD: 'CONV_UNREAD', // 未读数变更
    PIN: 'CONV_PIN', // 会话置顶
    DELETE: 'CONV_DELETE', // 删除会话
  },
  // 消息模块
  MESSAGE: {
    NEW: 'MSG_NEW', // 新消息
    RECALL: 'MSG_RECALL', // 消息撤回
  },
  // 好友申请
  FRIEND: {
    APPLY: 'FRIEND_APPLY', // 新好友申请
    AGREE: 'FRIEND_AGREE', // 申请通过
    REJECT: 'FRIEND_REJECT', // 申请拒绝
  },
}
/**
 * 响应状态码
 * 0 = 成功
  1000+ = 客户端错误（前端传参错、没权限、用户不在线）
  5000+ = 服务端错误（服务器挂了、代码报错、Redis/DB 异常）
 */
const RESPONSE_CODE = {
  SUCCESS: 0,
  PARAM_ERROR: 1001,
  NO_PERMISSION: 1002,
  USER_OFFLINE: 1003,
  SERVER_ERROR: 5001,
}

module.exports = {
  SOCKET_EVENT,
  EVENT_TYPE,
  RESPONSE_CODE,
}
