<template>
  <div class="post-container">
    <el-form ref="formData" :rules="rules" :model="formData" label-width="120px">
      <sticky :class-name="'sub-navbar'" style="margin-bottom: 20px" :z-index="10">
        <el-button type="success" size="medium" @click="onSubmit">确认</el-button>
        <el-button type="warning" size="medium" @click="onCancel">取消</el-button>
      </sticky>
      <div class="form-container">
        <el-row>
          <el-col :span="16">
            <el-form-item label="词汇" prop="word">
              <el-input v-model="formData.word" type="text" autocomplete="off" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="16">
            <el-form-item label="解释" prop="explain">
              <el-input v-model="formData.explain" type="textarea" :rows="5" autocomplete="off" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
    </el-form>
  </div>
</template>

<script>
import Sticky from '@/components/Sticky'
import { create, update, details } from '@/api/word'

export default {
  name: 'WordDetails',
  components: { Sticky },
  props: {
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      // 表单验证规则
      rules: {
        word: [
          { required: true, trigger: 'blur', message: '请输入词汇' },
          { min: 1, trigger: 'blur', message: '词汇至少1个字符' },
          { max: 100, trigger: 'blur', message: '词汇至多100个字符' }
        ],
        explain: [
          { required: true, trigger: 'blur', message: '请输入解释' },
          { min: 1, trigger: 'blur', message: '解释至少1个字符' },
          { max: 500, trigger: 'blur', message: '解释至多500个字符' }
        ]
      },
      // form数据
      formData: {
        id: '',
        word: '',
        explain: ''
      }
    }
  },
  created() {
    this.load()
  },
  methods: {
    // 初始化数据
    load() {
      if (this.isEdit) {
        // 如果是编辑状态下，则渲染数据
        const id = this.$route.params.id
        details(id).then(response => {
          const { data } = response
          this.formData = {
            id: data.id,
            word: data.word,
            explain: data.explain
          }
        })
      }
    },
    // 正式添加
    onSubmit() {
      this.$refs.formData.validate((valid) => {
        if (valid) {
          // 发起请求
          if (this.isEdit) {
            // 编辑请求
            update(this.formData.id, this.formData).then(response => {
              const { message } = response
              this.$notify({
                title: message,
                message: '词汇编辑成功',
                duration: 5000,
                type: 'success'
              })
              this.onCancel()
            }).catch(error => {
              console.log(error)
            })
          } else {
            // 添加请求
            create(this.formData).then(response => {
              const { message } = response
              this.$notify({
                title: message,
                message: '词汇添加成功',
                duration: 5000,
                type: 'success'
              })
              this.onCancel()
            }).catch(error => {
              console.log(error)
            })
          }
        }
      })
    },
    // 取消
    onCancel() {
      this.$router.push('/word/list')
    }
  }
}
</script>
