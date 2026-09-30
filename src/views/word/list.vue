<template>
  <div class="app-container">
    <div class="filter-container">
      <el-form>
        <el-row type="flex" align="middle">
          <el-col :span="6">
            <el-input v-model="param.search" placeholder="按词汇搜索" @keyup.enter.native="search" />
          </el-col>
          <el-col :span="2" :offset="1">
            <el-button type="primary" size="mini" icon="el-icon-search" @click="search">查询</el-button>
          </el-col>
          <el-col :span="2" :offset="1">
            <el-button type="success" size="mini" icon="el-icon-plus" @click="handle('add')">新增</el-button>
          </el-col>
        </el-row>
      </el-form>
    </div>

    <el-table :data="data.list" border style="width: 100%">
      <el-table-column label="ID" prop="id" width="80" />
      <el-table-column label="词汇" prop="word" width="200" />
      <el-table-column label="解释" prop="explain" show-overflow-tooltip />
      <el-table-column label="操作" width="220">
        <template slot-scope="{row}">
          <el-button type="success" size="mini" icon="el-icon-edit" @click="handle('edit', row.id)">编辑</el-button>
          <el-popconfirm
            style="margin-left: 10px"
            confirm-button-text="确定"
            cancel-button-text="取消"
            icon="el-icon-info"
            icon-color="red"
            title="确定删除该词汇吗？"
            @onConfirm="handle('del', row.id)"
          >
            <el-button slot="reference" type="warning" size="mini" icon="el-icon-delete">删除</el-button>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination-container">
      <el-pagination
        background
        layout="prev, pager, next, total"
        :current-page="param.page"
        :page-size="param.size"
        :total="data.total"
        @current-change="pgChange"
      />
    </div>
  </div>
</template>

<script>
import { list, del } from '@/api/word'

export default {
  name: 'WordList',
  data() {
    return {
      data: {
        list: [],
        total: 0
      },
      // 查询条件配置
      param: {
        page: 1,
        size: 15,
        search: ''
      }
    }
  },
  mounted() {
    this.load()
  },
  methods: {
    // 加载数据
    load() {
      list(this.param).then((response) => {
        const { data } = response
        this.data = data
      })
    },
    // 查询
    search() {
      this.param.page = 1
      this.load()
    },
    // 翻页
    pgChange(page) {
      this.param.page = page
      this.load()
    },
    handle(mod, id) {
      switch (mod) {
        // 新增
        case 'add':
          this.$router.push('/word/add')
          break
          // 编辑
        case 'edit':
          this.$router.push('/word/edit/' + id)
          break
          // 删除
        case 'del':
          this.del(id)
          break
      }
    },
    // 删除
    del(id) {
      // 执行删除
      del(id).then(response => {
        const { message } = response
        this.$notify({
          title: message,
          message: '删除成功',
          duration: 5000,
          type: 'success'
        })
        this.load()
      }).catch(error => {
        console.log(error)
      })
    }
  }
}
</script>
