<template>
  <word-details :is-edit="false" />
</template>

<script>
import WordDetails from "./components/details"
export default {
  name: "WordAdd",
  components: { WordDetails }
}
</script>
