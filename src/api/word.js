import request from '@/utils/request'

// 创建词汇
export function create(data) {
  return request({
    url: "/v1/word/create",
    method: "post",
    data
  })
}

// 修改词汇
export function update(id, data) {
  return request({
    url: "/v1/word/update/" + id,
    method: "post",
    data
  })
}

// 获取词汇详情
export function details(id) {
  return request({
    url: "/v1/word/show/" + id,
    method: "get"
  })
}

// 获取词汇列表
export function list(params) {
  return request({
    url: "/v1/word/list",
    method: "get",
    params
  })
}

// 删除词汇
export function del(id) {
  return request({
    url: "/v1/word/delete/" + id,
    method: "post"
  })
}
