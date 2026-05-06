import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import thermometerData from '../data/thermometer.json'

export const useThermometerStore = defineStore('thermometer', () => {
  const data = ref(thermometerData)
  const numberOfStudents = ref(40)
  const costPerStudent = ref(500)

  const currentMonth = computed(() => {
    return data.value[data.value.length - 1]
  })

  const previousMonth = computed(() => {
    return data.value.length > 1 ? data.value[data.value.length - 2] : null
  })

  const addEntry = (date, value) => {
    data.value.push({ date, value })
  }

  const updateLatest = (value) => {
    if (data.value.length > 0) {
      data.value[data.value.length - 1].value = value
    }
  }

  return {
    data,
    numberOfStudents,
    costPerStudent,
    currentMonth,
    previousMonth,
    addEntry,
    updateLatest,
  }
})
