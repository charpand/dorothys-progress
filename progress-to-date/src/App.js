import Thermometer from '@/components/thermometer/Thermometer.vue'
import { useThermometerStore } from '@/stores/thermometer'

export default {
  components: {
    Thermometer,
  },
  data() {
    return {
      windowHeight: 800, // Fixed height matching body
    }
  },
  setup() {
    const store = useThermometerStore()
    return { store }
  },
  computed: {
    costPerStudent() {
      return this.store.costPerStudent
    },
    thermometerValues() {
      return this.store.data.map((entry, index) => ({
        value: entry.value,
        label: new Date(entry.date).toLocaleDateString('nl-NL', { day: '2-digit', month: '2-digit', year: 'numeric' }),
        color: this.getColorForMonth(index),
      }))
    },
    thermometerMax() {
      return this.store.numberOfStudents * this.costPerStudent
    },
    stepsForScale() {
      return Math.ceil(this.store.numberOfStudents / 5)
    },
    thermometerHeight() {
      return 700
    },
  },
  methods: {
    getColorForMonth(index) {
      const colors = ['#d32f2f', '#ff6b6b', '#ff9999', '#ffcccc']
      return colors[index] || '#d32f2f'
    },
  },
}
