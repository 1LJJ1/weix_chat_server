-- u：userInfo表
-- cov:conversation会话表
-- ct：contact联系人表
-- msg:messae私聊消息表
-- gmsg:group_message群消息表
select
  cov.id as session_id, -- 会话id
  cov.type as conversationType, -- 会话类型（0私聊，1群聊）
  u.avatar as contact_avatar, -- 用户头像
  u.username as contact_username, -- 用户名
  ct.remark_name as contact_remark_name, -- 联系人备注名称（联系人设置）
  ct.is_mute as contact_is_mute, -- 是否免打扰（联系人设置）
  coalesce(msg.content, gmsg.content) as last_content, -- 最新消息
  coalesce(msg.create_time, gmsg.create_time) as last_time, -- 最新消息的时间
  ifnull (unread_data.unread_count, 0) as contact_unread_count, -- 未读消息条数(私聊)
  ifnull (gmsgread.unread_count, 0) as group_unread_count, -- 未读消息条数(群组)
  -- 	群聊
  gi.group_name,
  gi.avatar as group_avatar,
  gm.is_mute as group_is_mute,
  gm.remark as group_remark,
  case
    when cov.type = 0 then ifnull (ct.is_top, 0) -- 私聊取联系人置顶
    when cov.type = 1 then ifnull (gm.is_top, 0) -- 群聊取群置顶表
    else 0
  end as is_top
from
  conversation as cov
  left join userinfo as u on cov.peer_id = u.id -- 连接用户表
  and cov.type = 0 -- 会话类型-0私聊
  and u.is_deleted = 0
  left join contact as ct on (
    ct.friend_user_id = cov.peer_id
    and ct.owner_user_id = :userId
  ) -- 连接联系人表（查询相关针对私聊会话的设置）
  and cov.type = 0
  and ct.is_deleted = 0
  left join ( -- 连接私聊消息表（查询最新的一条消息）
    select
      *
    from
      message
    where
      id in (
        select
          max(id)
        from
          message
        where
          is_deleted = 0
        group by
          least (to_user_id, from_user_id),
          greatest (to_user_id, from_user_id)
      )
  ) as msg on (
    cov.type = 0
    and (
      (
        msg.from_user_id = :userId
        and msg.to_user_id = cov.peer_id
      )
      or (
        msg.from_user_id = cov.peer_id
        and msg.to_user_id = :userId
      )
    )
  )
  left join ( -- 连接私聊消息表（查询未读消息）
    select
      count(*) as unread_count,
      uid1,
      uid2
    from
      (
        select
          least (from_user_id, to_user_id) as uid1,
          greatest (from_user_id, to_user_id) as uid2
        from
          message
        where
          is_deleted = 0
          and is_read = 0 -- 未读
          and to_user_id = :userId -- 接收者id
      ) as temp
    group by
      uid1,
      uid2
  ) as unread_data on (
    cov.type = 0
    and (
      (
        unread_data.uid1 = :userId
        and unread_data.uid2 = cov.peer_id
      )
      or (
        unread_data.uid2 = :userId
        and unread_data.uid1 = cov.peer_id
      )
    )
  )
  left join group_info as gi on cov.type = 1 -- 连接群组表
  and (cov.peer_id = gi.id)
  left join (
    select
      *
    from
      group_message
    where
      is_deleted = 0
      and id in (
        select
          max(id)
        from
          group_message
        where
          is_deleted = 0
        group by
          group_id
      )
  ) as gmsg on cov.type = 1
  and cov.peer_id = gmsg.group_id -- 连接群消息表（查询群组最新的消息）
  left join ( -- 连接群消息和群消息已读表查询（查询群组多少未读）
    select -- 总消息数 - 已读消息数 = 未读消息数
      gmsg_.group_id,
      count(gmsg_.id) - count(gmsgr.id) as unread_count
    from
      group_message gmsg_
      left join group_message_read gmsgr on gmsg_.group_id = gmsgr.group_id
      and gmsg_.id = gmsgr.msg_id
      and gmsgr.user_id = :userId
    where
      gmsg_.is_deleted = 0
      and gmsg_.from_user_id != :userId
    group by
      gmsg_.group_id
  ) as gmsgread on cov.type = 1
  and gmsgread.group_id = cov.peer_id
  left join group_member as gm on gm.group_id = cov.peer_id -- 连接群成员表
  and cov.user_id = gm.user_id
  and cov.type = 1
  and gm.is_deleted = 0
where
  cov.is_show = 1
  and cov.is_deleted = 0
  and cov.user_id = :userId
order by
  is_top desc,
  last_time desc;

-- 	添加到群消息已读表（group_message_read）的时候，（group_message）自身发的消息不需要设置已读，不然该sql语句查询出来会有问题
