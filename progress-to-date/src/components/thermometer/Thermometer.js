export default {
  props: {
    values: {
      type: Array,
      required: true,
      // Array of { value: number, label: string, color: string }
    },
    max: {
      type: Number,
      default: 20000,
    },
    format: {
      type: String,
      default: '',
    },
    steps: {
      type: Number,
      default: 5,
    },
    size: {
      type: String,
      default: 'normal',
      validator: (v) => ['small', 'normal', 'large'].includes(v),
    },
    height: {
      type: Number,
      default: 300,
    },
    theme: {
      type: String,
      default: 'light',
      validator: (v) => ['light', 'dark'].includes(v),
    },
    reverseGradient: {
      type: Boolean,
      default: false,
    },
    costPerStudent: {
      type: Number,
      default: 500,
    },
  },
  data() {
    return {
      hoveredIndex: -1,
    }
  },
  methods: {
    formatCurrency(value) {
      return value.toFixed(2)
    },
  },
  computed: {
    intervals() {
      const intervals = []
      const costPerStudent = this.costPerStudent
      const numberOfStudents = Math.ceil(this.max / costPerStudent)

      // Create intervals every 5 students
      for (let students = 0; students <= numberOfStudents; students += 5) {
        const val = students * costPerStudent
        const percent = (val / this.max) * 100
        intervals.push({
          percent,
          label: students + ' student(en)',
        })
      }
      return intervals
    },
    totalValue() {
      return this.values.reduce((sum, item) => sum + item.value, 0)
    },
    totalStudents() {
      return Math.floor(this.totalValue / this.costPerStudent)
    },
    totalPercent() {
      return (this.totalValue / this.max) * 100
    },
    stackedLevels() {
      let bottomPercent = 0
      let cumulativeValue = 0
      return this.values.map((item) => {
        const itemPercent = (item.value / this.max) * 100
        cumulativeValue += item.value
        const level = {
          value: item.value,
          label: item.label,
          cumulativeValue: this.formatCurrency(cumulativeValue),
          color: item.color || '#f44336',
          height: itemPercent,
          bottom: bottomPercent,
        }
        bottomPercent += itemPercent
        return level
      })
    },
  },
}
