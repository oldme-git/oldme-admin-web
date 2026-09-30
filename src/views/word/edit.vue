<template>
  <word-details :is-edit="true" />
</template>

<script>
import WordDetails from "./components/details"

export default {
  name: "WordEdit",
  components: { WordDetails }
}
</script>
