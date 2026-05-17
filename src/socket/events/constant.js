module.exports = {
  // 全局唯一通用通知事件（所有模块刷新都用它）
  NOTIFY: 'im:notify',

  // 通知类型 TYPE 枚举（所有刷新类型统一管理）
  NOTIFY_TYPE: {
    CONVERSATION_UPDATED: 'CONVERSATION_UPDATED', // 会话更新通知（新增/修改/删除会话后通知客户端刷新会话列表）
  },
}
